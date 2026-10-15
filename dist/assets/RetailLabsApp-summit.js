import{A as e,C as t,D as n,O as r,S as i,T as a,_ as o,a as s,b as c,g as l,l as u,u as d,v as f,w as p,x as m,y as h}from"./StyledButton-DxG7bmeN.js";import{t as g}from"./ThemeProvider-xYsijWip.js";import{$ as _,B as v,I as y,J as b,L as x,P as S,X as C,Y as w,_ as T,at as ee,b as te,c as E,ct as D,g as O,it as k,l as A,lt as j,m as ne,nt as re,o as ie,ot as ae,p as oe,q as se,r as ce,rt as le,s as ue,st as de,t as fe,u as pe,ut as M,v as me,x as he,y as ge,z as _e}from"./LaunchpadMainContent-summit.js";import{t as ve}from"./check-double-stroke-DerRfW7D.js";import{t as ye}from"./trial-welcome-hero-BCnuSsLZ.js";import{o as be}from"./prototypeCatalog-DzbCuSpF.js";import{a as xe,i as Se,n as Ce,o as we,r as Te,s as Ee,t as De}from"./v2-launchpad-illustration-BCBFY068.js";import{t as Oe}from"./v5-idle-visual-DkYGowGR.js";import{t as ke}from"./v5-copilot-visual-hQyFJQPD.js";import{n as Ae,t as je}from"./v6-ai-glow-open-BvWGDslq.js";var Me={top:`bottom`,"top-start":`bottom-left`,"top-end":`bottom-right`,right:`left`,"right-start":`left-top`,"right-end":`left-bottom`,bottom:`top`,"bottom-start":`top-left`,"bottom-end":`top-right`,left:`right`,"left-start":`right-top`,"left-end":`right-bottom`},Ne={"bottom-left":`bottom-right`,"bottom-right":`bottom-left`,"top-left":`top-right`,"top-right":`top-left`},Pe=(e,t)=>{let n=Me[t];return e.rtl&&(n=Ne[n]||n),n},Fe={end:`right`,"end-top":`right-start`,"end-bottom":`right-end`,start:`left`,"start-top":`left-start`,"start-bottom":`left-end`},Ie={left:`right`,"left-start":`right-start`,"left-end":`right-end`,right:`left`,"right-start":`left-start`,"right-end":`left-end`},Le=(e,t)=>{let n=Fe[e]||e;return t.rtl&&(n=Ie[n]||n),n},Re={top:[`top-start`,`top`,`top-end`],right:[`right-start`,`right`,`right-end`],bottom:[`bottom-start`,`bottom`,`bottom-end`],left:[`left-start`,`left`,`left-end`]},ze={top:`bottom`,right:`left`,bottom:`top`,left:`right`},Be=(e,t,n)=>{if(Array.isArray(n)&&n.length>0)return n.map(e=>Le(e,t));let r=e.split(`-`)[0],i=[...Re[r]],a=Re[ze[r]];return i.splice(i.indexOf(e),1),[...i,...a]},Ve=(e,t,n)=>{let r=Le(t,e);return[r,Be(r,e,n)]},He=(e,n)=>{let r=e.split(`-`)[0];return t([`&`,`::before,&`,`::after{animation:0.3s ease-in-out `,`;}`],n,n,m([`0%,66%{`,`:2px;border:transparent;}`],r))},Ue=(e,n,r,i)=>{let a=n/-2,o=Math.round((a+r+.3)*100)/100,s=`${a}px`,c=`${o}px`,l=`${n+i}px`,u=i===0?`50%`:`calc(50% + ${i}px)`,d,f;return e.startsWith(`top`)?(f=`rotate(-135deg)`,d=t([`top:`,`;right:`,`;left:`,`;margin-left:`,`;`],c,e===`top-right`&&l,e===`top`?u:e===`top-left`&&l,e===`top`&&s)):e.startsWith(`right`)?(f=`rotate(-45deg)`,d=t([`top:`,`;right:`,`;bottom:`,`;margin-top:`,`;`],e===`right`?u:e===`right-top`&&l,c,e===`right-bottom`&&l,e===`right`&&s)):e.startsWith(`bottom`)?(f=`rotate(45deg)`,d=t([`right:`,`;bottom:`,`;left:`,`;margin-left:`,`;`],e===`bottom-right`&&l,c,e===`bottom`?u:e===`bottom-left`&&l,e===`bottom`&&s)):e.startsWith(`left`)&&(f=`rotate(135deg)`,d=t([`top:`,`;bottom:`,`;left:`,`;margin-top:`,`;`],e===`left`?u:e===`left-top`&&l,l,c,e===`left`&&s)),t([`&::before,&::after{transform:`,`;`,`;}`],f,d)};function We(e,n={}){let r=l(n.inset||`0`),i=l(n.size||`6`),a=l(n.shift||`0`),o=i*2/Math.sqrt(2)+2,s=Math.round(o*100)/100,c=`${s}px`;return t([`position:relative;&::before,&::after{position:absolute;border-width:inherit;border-style:inherit;background-color:inherit;width:`,`;height:`,`;content:'';box-sizing:inherit;}&::before{border-color:inherit;clip-path:polygon(100% `,`px,`,`px 100%,100% 100%);}&::after{border-color:transparent;background-clip:content-box;clip-path:polygon(100% `,`px,`,`px 100%,100% 100%);}`,`;`,`;`],c,c,2,2,0,0,Ue(e,s,r,a),n.animationModifier&&He(e,n.animationModifier))}var Ge=[`top`,`top-start`,`top-end`,`bottom`,`bottom-start`,`bottom-end`,`end`,`end-top`,`end-bottom`,`start`,`start-top`,`start-bottom`],N=e(r(),1),P=e(n(),1),F=e(c());function Ke(e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}var qe=[`top`,`right`,`bottom`,`left`],Je=[`start`,`end`],Ye=qe.reduce((e,t)=>e.concat(t,t+`-`+Je[0],t+`-`+Je[1]),[]),Xe=Math.min,Ze=Math.max,Qe=Math.round,$e=Math.floor,I=e=>({x:e,y:e}),et={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function tt(e,t){return typeof e==`function`?e(t):e}function nt(e){return e.split(`-`)[0]}function L(e){return e.split(`-`)[1]}function rt(e){return e===`x`?`y`:`x`}function it(e){return e===`y`?`height`:`width`}function at(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function ot(e){return rt(at(e))}function st(e,t,n){n===void 0&&(n=!1);let r=L(e),i=ot(e),a=it(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=gt(o)),[o,gt(o)]}function ct(e){let t=gt(e);return[lt(e),t,lt(t)]}function lt(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}var ut=[`left`,`right`],dt=[`right`,`left`],ft=[`top`,`bottom`],pt=[`bottom`,`top`];function mt(e,t,n){switch(e){case`top`:case`bottom`:return n?t?dt:ut:t?ut:dt;case`left`:case`right`:return t?ft:pt;default:return[]}}function ht(e,t,n,r){let i=L(e),a=mt(nt(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(lt)))),a}function gt(e){let t=nt(e);return et[t]+e.slice(t.length)}function _t(e){return{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}function vt(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:_t(e)}function yt(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function bt(e,t,n){let{reference:r,floating:i}=e,a=at(t),o=ot(t),s=it(o),c=nt(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}let m=L(t);return m&&(p[o]+=f*(m===`end`?1:-1)*(n&&l?-1:1)),p}async function xt(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=tt(t,e),p=vt(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=yt(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=yt(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var St=50,Ct=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:xt},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=bt(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<St&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=bt(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}};function wt(e,t,n){return(e?[...n.filter(t=>L(t)===e),...n.filter(t=>L(t)!==e)]:n.filter(e=>nt(e)===e)).filter(n=>!e||L(n)===e||(t?lt(n)!==n:!1))}var Tt=function(e){return e===void 0&&(e={}),{name:`autoPlacement`,options:e,async fn(t){let{rects:n,middlewareData:r,placement:i,platform:a,elements:o}=t,{crossAxis:s=!1,alignment:c,allowedPlacements:l=Ye,autoAlignment:u=!0,...d}=tt(e,t),f=c!==void 0||l===Ye?wt(c||null,u,l):l,p=r.autoPlacement?.index||0,m=f[p];if(m==null)return{};if(i!==m)return{reset:{placement:f[0]}};let h=await a.detectOverflow(t,d),g=st(m,n,await(a.isRTL==null?void 0:a.isRTL(o.floating))),_=[h[nt(m)],h[g[0]],h[g[1]]],v=[...r.autoPlacement?.overflows||[],{placement:m,overflows:_}],y=f[p+1];if(y)return{data:{index:p+1,overflows:v},reset:{placement:y}};let b=v.map(e=>{let t=L(e.placement);return[e.placement,t&&s?e.overflows.slice(0,2).reduce((e,t)=>e+t,0):e.overflows[0],e.overflows]}).sort((e,t)=>e[1]-t[1]),x=b.filter(e=>e[2].slice(0,L(e[0])?2:3).every(e=>e<=0))[0]?.[0]||b[0][0];return x===i?{}:{data:{index:p+1,overflows:v},reset:{placement:x}}}}},Et=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=tt(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=nt(r),_=at(o),v=nt(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[gt(o)]:ct(o)),x=p!==`none`;!d&&x&&b.push(...ht(o,m,p,y));let S=[o,...b],C=await s.detectOverflow(t,h),w=[],T=i.flip?.overflows||[];if(l&&w.push(C[g]),u){let e=st(r,a,y);w.push(C[e[0]],C[e[1]])}if(T=[...T,{placement:r,overflows:w}],!w.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=S[e];if(t&&(!(u===`alignment`&&_!==at(t))||T.every(e=>at(e.placement)!==_||e.overflows[0]>0)))return{data:{index:e,overflows:T},reset:{placement:t}};let n=T.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=T.filter(e=>{if(x){let t=at(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o;break}if(r!==n)return{reset:{placement:n}}}return{}}}};function Dt(){return typeof window<`u`}function Ot(e){return kt(e)?(e.nodeName||``).toLowerCase():`#document`}function R(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function z(e){return((kt(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function kt(e){return Dt()?e instanceof Node||e instanceof R(e).Node:!1}function B(e){return Dt()?e instanceof Element||e instanceof R(e).Element:!1}function V(e){return Dt()?e instanceof HTMLElement||e instanceof R(e).HTMLElement:!1}function At(e){return!Dt()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof R(e).ShadowRoot}function jt(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=H(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function Mt(e){return/^(table|td|th)$/.test(Ot(e))}function Nt(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}var Pt=/transform|translate|scale|rotate|perspective|filter/,Ft=/paint|layout|strict|content/,It=e=>!!e&&e!==`none`,Lt;function Rt(e){let t=B(e)?H(e):e;return It(t.transform)||It(t.translate)||It(t.scale)||It(t.rotate)||It(t.perspective)||!Bt()&&(It(t.backdropFilter)||It(t.filter))||Pt.test(t.willChange||``)||Ft.test(t.contain||``)}function zt(e){let t=Ut(e);for(;V(t)&&!Vt(t);){if(Rt(t))return t;if(Nt(t))return null;t=Ut(t)}return null}function Bt(){return Lt??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`),Lt}function Vt(e){return/^(html|body|#document)$/.test(Ot(e))}function H(e){return R(e).getComputedStyle(e)}function Ht(e){return B(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ut(e){if(Ot(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||At(e)&&e.host||z(e);return At(t)?t.host:t}function Wt(e){let t=Ut(e);return Vt(t)?(e.ownerDocument||e).body:V(t)&&jt(t)?t:Wt(t)}function Gt(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=Wt(e),i=r===e.ownerDocument?.body,a=R(r);if(i){let e=Kt(a);return t.concat(a,a.visualViewport||[],jt(r)?r:[],e&&n?Gt(e):[])}else return t.concat(r,Gt(r,[],n))}function Kt(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function qt(e){let t=H(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=V(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=Qe(n)!==a||Qe(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function Jt(e){return B(e)?e:e.contextElement}function Yt(e){let t=Jt(e);if(!V(t))return I(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=qt(t),o=(a?Qe(n.width):n.width)/r,s=(a?Qe(n.height):n.height)/i;return(!o||!Number.isFinite(o))&&(o=1),(!s||!Number.isFinite(s))&&(s=1),{x:o,y:s}}var Xt=I(0);function Zt(e){let t=R(e);return!Bt()||!t.visualViewport?Xt:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Qt(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===R(e)}function $t(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=Jt(e),o=I(1);t&&(r?B(r)&&(o=Yt(r)):o=Yt(e));let s=Qt(a,n,r)?Zt(a):I(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a&&r){let e=R(a),t=B(r)?R(r):r,n=e,i=Kt(n);for(;i&&t!==n;){let e=Yt(i),t=i.getBoundingClientRect(),r=H(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=R(i),i=Kt(n)}}return yt({width:u,height:d,x:c,y:l})}function en(e,t){let n=Ht(e).scrollLeft;return t?t.left+n:$t(z(e)).left+n}function tn(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-en(e,n),y:n.top+t.scrollTop}}function nn(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=z(r),s=t?Nt(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=I(1),u=I(0),d=V(r);if((d||!a)&&((Ot(r)!==`body`||jt(o))&&(c=Ht(r)),d)){let e=$t(r);l=Yt(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?tn(o,c):I(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}}function rn(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function an(e){let t=Ht(e),n=e.ownerDocument.body,r=Ze(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=Ze(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+en(e),o=-t.scrollTop;return H(n).direction===`rtl`&&(a+=Ze(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}var on=25;function sn(e,t,n){n===void 0&&(n=`viewport`);let r=n===`layoutViewport`,i=R(e),a=z(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,l=0,u=0;if(o){let e=!Bt()||t===`fixed`;r?e||(l=-o.offsetLeft,u=-o.offsetTop):(s=o.width,c=o.height,e&&(l=o.offsetLeft,u=o.offsetTop))}if(en(a)<=0){let e=a.ownerDocument,t=e.body,n=getComputedStyle(t),r=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,i=Math.abs(a.clientWidth-t.clientWidth-r),o=getComputedStyle(a).scrollbarGutter===`stable both-edges`?i/2:i;o<=on&&(s-=o)}return{width:s,height:c,x:l,y:u}}function cn(e,t){let n=$t(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=Yt(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function ln(e,t,n){let r;if(t===`viewport`||t===`layoutViewport`)r=sn(e,n,t);else if(t===`document`)r=an(z(e));else if(B(t))r=cn(t,n);else{let n=Zt(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return yt(r)}function un(e,t){let n=t.get(e);if(n)return n;let r=Gt(e,[],!1).filter(e=>B(e)&&Ot(e)!==`body`),i=null,a=H(e).position===`fixed`,o=a?Ut(e):e;for(;B(o)&&!Vt(o);){let e=H(o),t=Rt(o),n=i?i.position:a?`fixed`:``;!t&&(n===`fixed`||n===`absolute`&&e.position===`static`)?r=r.filter(e=>e!==o):i=e,o=Ut(o)}return t.set(e,r),r}function dn(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?Nt(t)?[]:un(t,this._c):[].concat(n),r],o=ln(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=ln(t,a[e],i);s=Ze(n.top,s),c=Xe(n.right,c),l=Xe(n.bottom,l),u=Ze(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}}function fn(e){let{width:t,height:n}=qt(e);return{width:t,height:n}}function pn(e,t,n){let r=V(t),i=z(t),a=n===`fixed`,o=$t(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=I(0);if((r||!a)&&((Ot(t)!==`body`||jt(i))&&(s=Ht(t)),r)){let e=$t(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}!r&&i&&(c.x=en(i));let l=i&&!r&&!a?tn(i,s):I(0);return{x:o.left+s.scrollLeft-c.x-l.x,y:o.top+s.scrollTop-c.y-l.y,width:o.width,height:o.height}}function mn(e){return H(e).position===`static`}function hn(e,t){if(!V(e)||H(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return z(e)===n&&(n=n.ownerDocument.body),n}function gn(e,t){let n=R(e);if(Nt(e))return n;if(!V(e)){let t=Ut(e);for(;t&&!Vt(t);){if(B(t)&&!mn(t))return t;t=Ut(t)}return n}let r=hn(e,t);for(;r&&Mt(r)&&mn(r);)r=hn(r,t);return r&&Vt(r)&&mn(r)&&!Rt(r)?n:r||zt(e)||n}var _n=async function(e){let t=this.getOffsetParent||gn,n=this.getDimensions,r=await n(e.floating);return{reference:pn(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function vn(e){return H(e).direction===`rtl`}var yn={convertOffsetParentRelativeRectToViewportRelativeRect:nn,getDocumentElement:z,getClippingRect:dn,getOffsetParent:gn,getElementRects:_n,getClientRects:rn,getDimensions:fn,getScale:Yt,isElement:B,isRTL:vn};function bn(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function xn(e,t,n){let r=null,i,a=z(e);function o(){var e;clearTimeout(i),(e=r)==null||e.disconnect(),r=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(n||t(),!f||!p)return;let m=$e(d),h=$e(a.clientWidth-(u+f)),g=$e(a.clientHeight-(d+p)),_=$e(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:Ze(0,Xe(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(!bn(l,e.getBoundingClientRect()))return s();if(n!==c){if(!y)return s();n?s(!1,n):i=setTimeout(()=>{s(!1,1e-7)},1e3)}y=!1}try{r=new IntersectionObserver(b,{...v,root:a.ownerDocument})}catch{r=new IntersectionObserver(b,v)}r.observe(e)}let c=R(e),l=()=>s(n);return c.addEventListener(`resize`,l),s(!0),()=>{c.removeEventListener(`resize`,l),o()}}function Sn(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=Jt(e),u=i||a?[...l?Gt(l):[],...t?Gt(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n),a&&e.addEventListener(`resize`,n)});let d=l&&s?xn(l,n,a):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?$t(e):null;c&&g();function g(){let t=$t(e);h&&!bn(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}var Cn=Tt,wn=Et,Tn=(e,t,n)=>{let r=new Map,i=n??{},a={...yn,...i.platform,_c:r};return Ct(e,t,{...i,platform:a})},En=typeof document<`u`?N.useLayoutEffect:function(){};function Dn(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e==`function`&&e.toString()===t.toString())return!0;let n,r,i;if(e&&t&&typeof e==`object`){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(r=n;r--!==0;)if(!Dn(e[r],t[r]))return!1;return!0}if(i=Object.keys(e),n=i.length,n!==Object.keys(t).length)return!1;for(r=n;r--!==0;)if(!{}.hasOwnProperty.call(t,i[r]))return!1;for(r=n;r--!==0;){let n=i[r];if(!(n===`_owner`&&e.$$typeof)&&!Dn(e[n],t[n]))return!1}return!0}return e!==e&&t!==t}function On(e){return typeof window>`u`?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function kn(e,t){let n=On(e);return Math.round(t*n)/n}function An(e){let t=N.useRef(e);return En(()=>{t.current=e}),t}function jn(e){e===void 0&&(e={});let{placement:t=`bottom`,strategy:n=`absolute`,middleware:r=[],platform:i,elements:{reference:a,floating:o}={},transform:s=!0,whileElementsMounted:c,open:l}=e,[u,d]=N.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[f,p]=N.useState(r);Dn(f,r)||p(r);let[m,h]=N.useState(null),[g,_]=N.useState(null),v=N.useCallback(e=>{e!==S.current&&(S.current=e,h(e))},[]),y=N.useCallback(e=>{e!==C.current&&(C.current=e,_(e))},[]),b=a||m,x=o||g,S=N.useRef(null),C=N.useRef(null),w=N.useRef(u),T=c!=null,ee=An(c),te=An(i),E=An(l),D=N.useCallback(()=>{if(!S.current||!C.current)return;let e={placement:t,strategy:n,middleware:f};te.current&&(e.platform=te.current),Tn(S.current,C.current,e).then(e=>{let t={...e,isPositioned:E.current!==!1};O.current&&!Dn(w.current,t)&&(w.current=t,P.flushSync(()=>{d(t)}))})},[f,t,n,te,E]);En(()=>{l===!1&&w.current.isPositioned&&(w.current.isPositioned=!1,d(e=>({...e,isPositioned:!1})))},[l]);let O=N.useRef(!1);En(()=>(O.current=!0,()=>{O.current=!1}),[]),En(()=>{if(b&&(S.current=b),x&&(C.current=x),b&&x){if(ee.current)return ee.current(b,x,D);D()}},[b,x,D,ee,T]);let k=N.useMemo(()=>({reference:S,floating:C,setReference:v,setFloating:y}),[v,y]),A=N.useMemo(()=>({reference:b,floating:x}),[b,x]),j=N.useMemo(()=>{let e={position:n,left:0,top:0};if(!A.floating)return e;let t=kn(A.floating,u.x),r=kn(A.floating,u.y);return s?{...e,transform:`translate(`+t+`px, `+r+`px)`,...On(A.floating)>=1.5&&{willChange:`transform`}}:{position:n,left:t,top:r}},[n,s,A.floating,u.x,u.y]);return N.useMemo(()=>({...u,update:D,refs:k,elements:A,floatingStyles:j}),[u,D,k,A,j])}var Mn=(e,t)=>{let n=wn(e);return{name:n.name,fn:n.fn,options:[e,t]}},Nn=(e,t)=>{let n=Cn(e);return{name:n.name,fn:n.fn,options:[e,t]}},Pn=p.p.attrs({"data-garden-id":`tooltip.paragraph`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledParagraph`,componentId:`sc-wuqkfc-0`})([`margin:0;`,`;`],o),Fn=p.strong.attrs({"data-garden-id":`tooltip.title`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledTitle`,componentId:`sc-vnjcvz-0`})([`display:none;margin:0;font-weight:`,`;`,`;`],e=>e.theme.fontWeights.semibold,o),In=p.div.attrs({"data-garden-id":`tooltip.tooltip`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledTooltip`,componentId:`sc-gzzjq4-0`})([`display:inline-block;border:`,`;box-sizing:border-box;direction:`,`;text-align:`,`;font-weight:`,`;`,`;&[aria-hidden='true']{display:none;}`,`;`,`;`],e=>e.theme.borders.sm,e=>e.theme.rtl&&`rtl`,e=>e.theme.rtl?`right`:`left`,e=>e.theme.fontWeights.regular,({theme:e,$hasArrow:n,$placement:r,$size:i})=>{let a=`${e.space.base*1.5}px`,o=e.borderRadii.sm,s=`0 1em`,c,l,d=`nowrap`,f=u(e.space.base*5,e.fontSizes.sm),p=e.fontSizes.sm,m,h,g;i!==`small`&&(o=e.borderRadii.md,l=`break-word`,d=`normal`,g=`break-word`),i===`extra-large`?(s=`${e.space.base*10}px`,c=`460px`,f=u(e.space.base*5,e.fontSizes.md),h=`${e.space.base*2.5}px`):i===`large`?(s=`${e.space.base*5}px`,c=`270px`,f=u(e.space.base*5,e.fontSizes.md),h=`${e.space.base*2}px`):i===`medium`&&(s=`1em`,c=`140px`,f=u(e.space.base*4,e.fontSizes.sm)),(i===`extra-large`||i===`large`)&&(p=e.fontSizes.md,m=`block`);let _,v;return n&&(i===`small`?(_=a,v=[`left-start`,`left-end`,`right-start`,`right-end`].includes(r)?`-${e.borderRadii.md}px`:`0`):i===`medium`?_=a:i===`large`?(a=`${e.space.base*2}px`,_=a):i===`extra-large`&&(a=`${e.space.base*3}px`,_=`${e.space.base*2.5}px`)),t([`margin:`,`;border-radius:`,`;padding:`,`;max-width:`,`;line-height:`,`;word-wrap:`,`;white-space:`,`;font-size:`,`;overflow-wrap:`,`;`,`;`,`{margin-top:`,`;}`,`{display:`,`;}`],a,o,s,c,f,g,d,p,l,n&&We(Pe(e,r),{size:_,shift:v}),Pn,h,Fn,m)},({theme:e,$type:n})=>{let r,i,a,o,s;return n===`light`?(a=d({theme:e,variable:`background.raised`}),r=d({theme:e,variable:`border.default`}),i=e.shadows.lg(`${e.space.base*(e.colors.base===`dark`?4:5)}px`,`${e.space.base*(e.colors.base===`dark`?6:7)}px`,d({variable:`shadow.medium`,theme:e})),o=d({theme:e,variable:`foreground.subtle`}),s=d({theme:e,variable:`foreground.default`})):(a=d({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:700}}),r=a,i=e.shadows.lg(`${e.space.base}px`,`${e.space.base*2}px`,d({variable:`shadow.small`,theme:e})),o=d({theme:e,hue:`white`})),t([`border-color:`,`;box-shadow:`,`;background-color:`,`;color:`,`;`,`{color:`,`;}`],r,i,a,o,Fn,s)},o),Ln=p.div.withConfig({displayName:`StyledTooltipWrapper`,componentId:`sc-1b7q9q6-0`})([`position:absolute;top:0;left:0;transition:opacity 10ms;opacity:1;z-index:`,`;&[aria-hidden='true']{visibility:hidden;opacity:0;}`],e=>e.$zIndex),Rn=(0,N.forwardRef)((e,t)=>N.createElement(Pn,Object.assign({ref:t},e)));Rn.displayName=`Tooltip.Paragraph`;var zn=(0,N.forwardRef)((e,t)=>N.createElement(Fn,Object.assign({ref:t},e)));zn.displayName=`Tooltip.Title`;var Bn=({delayMilliseconds:e=500,id:t,isLabel:n,isVisible:r,triggerRef:i})=>{let a=C(t),[o,s]=(0,N.useState)(r),c=(0,N.useRef)(!1),l=(0,N.useRef)(),u=(0,N.useRef)(),d=(0,N.useRef)(!1),f=(0,N.useCallback)((t=e)=>{if(d.current)return;clearTimeout(u.current);let n=setTimeout(()=>{c.current&&!d.current&&s(!0)},t);l.current=Number(n)},[e]),p=(0,N.useCallback)((t=e)=>{clearTimeout(l.current);let n=setTimeout(()=>{c.current&&s(!1)},t);u.current=Number(n)},[e]);(0,N.useEffect)(()=>(c.current=!0,()=>{c.current=!1}),[]),(0,N.useEffect)(()=>()=>{clearTimeout(l.current),clearTimeout(u.current)},[u,l]),(0,N.useEffect)(()=>{let e=i?.current?.getAttribute(`aria-haspopup`)===`true`?i.current:null,t=()=>{let t=e?.getAttribute(`aria-expanded`)===`true`;e&&t&&s(!1),d.current=t},n=new MutationObserver(t);return e&&n.observe(e,{attributes:!0,attributeFilter:[`aria-expanded`]}),t(),()=>n.disconnect()},[i]);let m=(0,N.useCallback)(({tabIndex:e=0,onMouseEnter:t,onMouseLeave:r,onFocus:s,onBlur:c,onKeyDown:l,...u}={})=>({tabIndex:e,onMouseEnter:b(t,()=>f()),onMouseLeave:b(r,()=>p()),onFocus:b(s,e=>{e.currentTarget.matches(`:focus-visible`)&&f()}),onBlur:b(c,()=>p(0)),onKeyDown:b(l,e=>{e.key===se.ESCAPE&&o&&p(0)}),[n?`aria-labelledby`:`aria-describedby`]:a,"data-garden-container-id":`containers.tooltip`,"data-garden-container-version":`2.2.2`,ref:i,...u}),[a,n,p,f,i,o]),h=(0,N.useCallback)(({role:e=`tooltip`,onMouseEnter:t,onMouseLeave:n,...r}={})=>({role:e,onMouseEnter:b(t,()=>f()),onMouseLeave:b(n,()=>p()),"aria-hidden":!o,id:a,...r}),[a,p,f,o]);return(0,N.useMemo)(()=>({isVisible:o,getTooltipProps:h,getTriggerProps:m,openTooltip:f,closeTooltip:p}),[p,h,m,f,o])},Vn=e=>{let{children:t,render:n=t,...r}=e;return N.createElement(N.Fragment,null,n(Bn(r)))};Vn.defaultProps={delayMilliseconds:500},Vn.propTypes={children:F.default.func,render:F.default.func,delayMilliseconds:F.default.number,id:F.default.string,isLabel:F.default.bool,isVisible:F.default.bool,triggerRef:F.default.any.isRequired};var Hn=[`auto`,...Ge],Un=[`small`,`medium`,`large`,`extra-large`],Wn=[`light`,`dark`],Gn=(e,t)=>{let n=e;return n===void 0&&(n=t===`dark`?`small`:`large`),n},Kn=({id:e,delayMS:t=500,isLabel:n,isInitialVisible:r,content:i,refKey:o=`ref`,placement:s=`top`,fallbackPlacements:c,children:l,hasArrow:u=!0,size:d,type:p=`dark`,appendToNode:m,zIndex:h,isVisible:g,onFocus:_,onBlur:v,...y})=>{let x=(0,N.useContext)(a)||f,S=(0,N.useRef)(null),C=(0,N.useRef)(null),{isVisible:T,getTooltipProps:ee,getTriggerProps:te,openTooltip:E,closeTooltip:D}=Bn({id:e,delayMilliseconds:t,isVisible:r,isLabel:n,triggerRef:S}),O=w(g,T),[k,A]=Ve(x,s===`auto`?`top`:s,c),{refs:j,placement:ne,update:re,floatingStyles:{transform:ie}}=jn({platform:{...yn,isRTL:()=>x.rtl},elements:{reference:S?.current,floating:C?.current},placement:k,middleware:s===`auto`?[Nn()]:[Mn({fallbackPlacements:A})]});(0,N.useEffect)(()=>{let e;return O&&j.reference.current&&j.floating.current&&(e=Sn(j.reference.current,j.floating.current,re,{elementResize:typeof ResizeObserver==`function`})),()=>e&&e()},[O,j.reference,j.floating,re]);let ae=N.Children.only(l),oe=N.createElement(Ln,{ref:C,style:{transform:ie},$zIndex:h,"aria-hidden":!O},N.createElement(In,Object.assign({$hasArrow:u,$placement:ne,$size:Gn(d,p),$type:p},ee({"aria-hidden":!O,onBlur:b(v,()=>D(0)),onFocus:b(_,E),...y})),i));return N.createElement(N.Fragment,null,(0,N.cloneElement)(ae,te({...ae.props,[o]:Ke([S,ae.ref?ae.ref:null])})),m?(0,P.createPortal)(oe,m):oe)};Kn.displayName=`Tooltip`,Kn.propTypes={appendToNode:F.default.any,hasArrow:F.default.bool,delayMS:F.default.number,id:F.default.string,content:F.default.node.isRequired,placement:F.default.oneOf(Hn),fallbackPlacements:F.default.arrayOf(F.default.oneOf(Hn.filter(e=>e!==`auto`))),size:F.default.oneOf(Un),type:F.default.oneOf(Wn),zIndex:F.default.oneOfType([F.default.number,F.default.string]),isInitialVisible:F.default.bool,isLabel:F.default.bool,refKey:F.default.string};var qn=Kn;qn.Paragraph=Rn,qn.Title=zn;var U=s(),Jn=(0,N.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsxs)(`g`,{fill:`currentColor`,children:[(0,U.jsx)(`rect`,{width:7,height:7,rx:1,ry:1}),(0,U.jsx)(`rect`,{width:7,height:7,y:9,rx:1,ry:1}),(0,U.jsx)(`rect`,{width:7,height:7,x:9,rx:1,ry:1}),(0,U.jsx)(`rect`,{width:7,height:7,x:9,y:9,rx:1,ry:1})]})]})),Yn=(0,N.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M6.5 2.5V1c0-.3.2-.5.5-.5h2c.3 0 .5.2.5.5v1.5M3 2.5h10m-6.5 11v-8m3 8v-8m-6-1V15c0 .3.2.5.5.5h8c.3 0 .5-.2.5-.5V4.5`})]})),Xn=(0,N.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`currentColor`,d:`M5.5 13a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm8 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-8 .9a.6.6 0 100 1.2.6.6 0 000-1.2zm8 0a.6.6 0 100 1.2.6.6 0 000-1.2zM15 2a1 1 0 01.965 1.262l-.037.11-2 5a1 1 0 01-.807.62L13 9H6c-.053 0-.105-.004-.156-.012L5.04 11h9.46a.5.5 0 01.09.992L14.5 12H5.039a1 1 0 01-.969-1.25l.04-.121.853-2.135L2.152.999.5 1A.5.5 0 01.008.59L0 .5A.5.5 0 01.41.008L.5 0h2a.5.5 0 01.43.245l.038.08L3.597 2H15zm0 1H4l2 5h7l2-5z`})]})),Zn=h,W={titleFg:`#2f3941`,emphasis:`#2f3130`,primary:`#406cc4`,cardBorder:`#d8dcde`,buttonBorder:`#999b97`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},Qn={title:`See it handle a return`,subtitle:`Try asking it about a return, a refund, or an exchange.`,questions:[`Where is my refund?`,`Why is my refund smaller than my order total?`]},$n=m`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,er=m`
  from { opacity: 0; transform: translateY(10px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,tr=m`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`,nr=p.div`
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
  animation: ${$n} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,rr=p.button`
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
  color: ${Zn.grey[600]};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,ir=p.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${W.blueBg};
  border-bottom: 1px solid ${W.cardBorder};
`,ar=p.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${W.titleFg};
`,or=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${W.titleFg};
`,sr=p.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  min-height: 380px;
  padding: 32px;
  overflow-y: auto;
`,cr=p.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${er} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,lr=p.div`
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
    background: ${Zn.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,ur=p.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,dr=p.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${W.agentLabelFg};
`,fr=p.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${Zn.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${W.agentBubbleFg};
`,pr=p.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,mr=p.button`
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
  animation: ${tr} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>320+e*90}ms;

  &:hover {
    background: rgba(47, 49, 48, 0.05);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,hr=p.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,gr=p.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  padding: 12px 24px;
  border: 2px solid ${W.inputFocusBorder};
  border-radius: 30px;
  background: ${Zn.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${W.inputPlaceholderFg};
`,_r=p.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 14px 20px;
  border: none;
  border-radius: 99px;
  background: ${W.emphasis};
  color: ${Zn.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
`,vr=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${W.blueBg};
`,yr=p.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,br=p.button`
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
`,xr=p.button`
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
`,Sr=p.button`
  height: 32px;
  padding: 0 12px;
  border: 1px solid ${W.buttonBorder};
  border-radius: 99px;
  background: ${Zn.white};
  color: ${W.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`;function Cr({test:e=Qn,onClose:t,onDoneForNow:n,onBackToWorkflow:r,onBuildNextWorkflow:i}){return(0,U.jsxs)(nr,{role:`dialog`,"aria-labelledby":`retail-test-agent-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,U.jsx)(rr,{type:`button`,onClick:t,"aria-label":`Close`,children:(0,U.jsx)(_e,{})}),(0,U.jsxs)(ir,{children:[(0,U.jsx)(ar,{id:`retail-test-agent-title`,children:e.title}),(0,U.jsx)(or,{children:e.subtitle})]}),(0,U.jsxs)(sr,{children:[(0,U.jsxs)(cr,{children:[(0,U.jsx)(lr,{"aria-hidden":`true`}),(0,U.jsxs)(ur,{children:[(0,U.jsx)(dr,{children:`AI agent`}),(0,U.jsx)(fr,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,U.jsx)(pr,{children:e.questions.map((e,t)=>(0,U.jsx)(mr,{type:`button`,$index:t,children:e},e))}),(0,U.jsxs)(hr,{children:[(0,U.jsx)(gr,{children:`Ask AI agent a question`}),(0,U.jsx)(_r,{type:`button`,children:`Send`})]})]}),(0,U.jsxs)(vr,{children:[(0,U.jsx)(br,{type:`button`,onClick:n||t,children:`I’m done for now`}),(0,U.jsxs)(yr,{children:[(0,U.jsx)(xr,{type:`button`,onClick:r,children:`Back`}),(0,U.jsx)(Sr,{type:`button`,onClick:i,children:`Add more retail skills`})]})]})]})}var wr=1;function Tr(e){wr=e}function Er(e){return Math.round(e*wr)}var G=h,K={titleFg:`#2f3941`,bodyFg:`#68737d`,emphasis:`#2f3130`,primary:`#406cc4`,subtleBorder:`#eae9e8`,cardBorder:`#d8dcde`,headerBg:`#f7f7f7`,iconBg:`#e9ebed`,purpleBg:`#eee7f3`,tagBg:`#8d59b1`,success:`#4b7d04`,blueCard:`#edf7ff`,blueBorder:`#cce0f1`,dropBorder:`#8b8e89`,disabledFg:`#8b8e89`,disabledBg:`rgba(100, 104, 100, 0.08)`},Dr=[{id:`returns`,title:`Returns, refunds, and exchanges`,preview:[{heading:`Eligibility & calculation`,steps:[{text:`Check return eligibility using store policies and item status. Show the customer financial outcomes after returns or exchanges.`},{enhanced:!0,addon:`revenue`,text:`If the customer would rather cancel than return, check whether the order can still be canceled and offer that first.`}]},{heading:`Exchanges`,steps:[{text:`Identify replacement items, verify availability, and calculate price or shipping differences.`,documentEnhanced:!0},{enhanced:!0,addon:`revenue`,text:`Offer an exchange or store credit before issuing a refund to the original payment method.`}]},{heading:`Refunds`,steps:[{text:`Confirm the refund destination, like store credit or original payment. Share deadlines, labels, and drop-off steps.`}]},{heading:`Replacement & escalation`,steps:[{enhanced:!0,addon:`photo-analysis`,text:`For damaged item claims, ask the customer for a photo and verify the damage before approving a replacement.`},{text:`Ship free replacements when appropriate. Create replacement orders, confirm shipping addresses, or escalate.`},{enhanced:!0,addon:`recurring-issues`,text:`Log the issue against the product and flag it when the same complaint keeps coming up.`}]},{heading:`Refund status`,steps:[{text:`Check whether the return shipped or arrived and if the refund is on time. Share the refund date and escalate overdue refunds.`}]}]},{id:`orders`,title:`Shopping assistant`,stepTitle:`Order management`,description:`Let your AI agent cancel orders and update addresses or items. Start with the standard process and build on it with your own policies.`,doc:`updated-policy.docx`,hideArchive:!0,addOns:[{id:`revenue`,title:`Revenue protection`,description:`Add how it handles customers who want to cancel an order.`},{id:`fraud`,title:`Fraud identification`,description:`Add checks for orders a customer doesn’t recognize.`},{id:`recurring-issues`,title:`Recurring issues workflow`,description:`Add tracking for recurring complaints about the same product.`}],test:{title:`See it handle order changes`,subtitle:`Try asking it about changing or canceling an order.`,questions:[`Why was my order canceled?`,`Can I remove something from my order?`]},preview:[{heading:`Cancellation requests`,steps:[{enhanced:!0,addon:`revenue`,text:`Before canceling, offer to swap the item, change the size, or move the delivery date.`},{text:`Record reason and check order status. Cancel, void shipping labels, and refund, or explain the refund process.`}]},{heading:`Unrecognized orders`,steps:[{text:`Investigate unrecognized orders and payment status. Initiate a return and refund if appropriate.`},{enhanced:!0,addon:`fraud`,text:`Compare the order with the customer’s account, address, and payment history, and flag anything suspicious for review.`}]},{heading:`Canceled order inquiries`,steps:[{text:`Identify cancellation reasons and provide next steps when customers ask why an order was canceled.`}]},{heading:`Address & item changes`,steps:[{text:`Validate addresses, adjust taxes, and process payment/refunds. Match requested item changes against catalog.`},{enhanced:!0,addon:`recurring-issues`,text:`Log item swaps against the product and flag it when the same complaint keeps coming up.`}]}]},{id:`tracking`,title:`Order tracking and status`},{id:`fulfillment`,title:`Fulfillment and delivery issues`},{id:`billing`,title:`Billing and payments`},{id:`promos`,title:`Promotions and discounts`},{id:`technical`,title:`Software and technical support`},{id:`account`,title:`Account management`}],Or=`Let your AI agent check eligibility, process exchanges, and track refunds. Start with the standard process and build on it with your own policies.`,kr=[{id:`revenue`,title:`Revenue protection`,description:`Add how it handles customers who want to cancel instead of return.`},{id:`photo-analysis`,title:`Damaged product photo analysis`,description:`Add photo verification for damaged item claims.`},{id:`recurring-issues`,title:`Recurring issues workflow`,description:`Add tracking for recurring complaints about the same product.`}],Ar=`Refunds_SOP.docx`,jr=6e4,Mr=1e4,Nr=m`
  from { opacity: 0; }
  to { opacity: 1; }
`,Pr=m`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Fr=p.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  animation: ${Nr} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ir=p.div`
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
  animation: ${Pr} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    height: auto;
    max-height: calc(100vh - 32px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Lr=p.div`
  display: flex;
  flex: 1;
  min-height: 0;

  @media (max-width: 860px) {
    flex-direction: column;
    overflow-y: auto;
  }
`,Rr=p.div`
  display: flex;
  flex-direction: column;
  flex: 0 0 457px;
  min-width: 0;
  background: ${G.white};

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,zr=p.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 40px 40px 24px;
`,Br=p.p`
  margin: 0 0 12px;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${K.titleFg};
`,Vr=p.h2`
  margin: 0 0 12px;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${K.titleFg};
`,Hr=p.p`
  margin: 0 0 20px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,Ur=p.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Wr=p.button`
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
`,Gr=p.span`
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
`,Kr=p.span`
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
`,qr=p.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,Jr=p.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${K.emphasis};
`,Yr=p.p`
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,Xr=p.p`
  margin: -8px 0 16px;
  font-size: 12px;
  line-height: 16px;
  color: ${K.bodyFg};
`,Zr=p.button`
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
`,Qr=m`
  0%, 80%, 100% { opacity: 0.28; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`,$r=p.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  margin-bottom: 20px;
  pointer-events: none;
`,ei=p.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  flex-shrink: 0;
`,ti=p.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: ${K.emphasis};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${Qr} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`,ni=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,ri=p.div`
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
`,ii=p.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,ai=p.button`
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
`,oi=p.div`
  position: relative;
  z-index: 1;
  pointer-events: auto;
`,si=p.div`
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
`,ci=p.span`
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
`,li=p.span`
  display: block;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,ui=p.span`
  display: block;
  margin-top: 4px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,di=p.div`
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
`,fi=p.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,pi=p.button`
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
`,mi=p.button`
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
`,hi=p.button`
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
`,gi=p.button`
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
`,_i=p.span`
  display: inline-flex;
`,vi=p.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  padding: 32px;
  background: ${K.purpleBg};
`,yi=p.button`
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
`,bi=p.span`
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
`,xi=p.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  margin-top: 20px;
  background: ${G.white};
  border: 1px solid ${K.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,Si=p.div`
  padding: 12px 24px;
  background: ${K.headerBg};
  border-bottom: 1px solid ${K.cardBorder};
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,Ci=p.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px 32px;
`,wi=p.h3`
  margin: 16px 0 8px;
  font-size: 14px;
  line-height: 25px;
  font-weight: 700;
  color: #293239;

  &:first-child {
    margin-top: 0;
  }
`,Ti=p.ul`
  margin: 0;
  padding-left: 20px;
  color: #293239;
  font-size: 14px;
  line-height: 25px;
  letter-spacing: -0.154px;

  strong {
    font-weight: 700;
  }
`,Ei=m`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
`,Di=p.li`
  color: ${({$enhanced:e})=>e?K.success:`#293239`};

  ${({$enhanced:e})=>e&&t`
      animation: ${Ei} 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,Oi=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: ${K.headerBg};
  border-top: 1px solid ${K.subtleBorder};
`,ki=p.button`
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
`,Ai=p.span`
  color: #228f67;
`,ji=p.button`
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
`,Mi=p.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 24px;
  height: 16px;
`,Ni=p.span`
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: ${G.white};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${Qr} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`;function Pi({workflow:e,addons:t,docState:n,onPublish:r,isPublishing:i,isPublished:a}){let o=e.preview||[{heading:e.title,steps:[{text:`This retail workflow is ready to customize.`}]}];return(0,U.jsxs)(xi,{children:[(0,U.jsx)(Si,{children:e.title}),(0,U.jsx)(Ci,{children:o.map(e=>{let r=e.steps.filter(e=>!e.enhanced||t?.[e.addon]);return(0,U.jsxs)(`div`,{children:[(0,U.jsx)(wi,{children:e.heading}),(0,U.jsx)(Ti,{children:r.map(t=>(0,U.jsxs)(Di,{$enhanced:!!t.enhanced,children:[t.text,t.documentEnhanced&&n===`ready`?(0,U.jsxs)(Ai,{children:[` `,`{Added from uploaded document crawl.}`]}):null]},`${e.heading}-${e.steps.indexOf(t)}`))})]},e.heading)})}),(0,U.jsxs)(Oi,{children:[(0,U.jsx)(ki,{type:`button`,style:e.hideArchive?{visibility:`hidden`}:void 0,children:`Archive`}),(0,U.jsx)(ji,{type:`button`,onClick:r,disabled:i||a,$loading:i,$inactive:a,"aria-busy":i,"aria-label":i?`Saving`:a?`Saved`:`Save`,children:i?(0,U.jsxs)(Mi,{"aria-hidden":`true`,children:[(0,U.jsx)(Ni,{}),(0,U.jsx)(Ni,{}),(0,U.jsx)(Ni,{})]}):`Save`})]})]})}function Fi({docName:e,docState:t,isDragOver:n,onPopulate:r,onClear:i,onDragOver:a,onDragLeave:o,onDrop:s}){return t===`processing`?(0,U.jsxs)($r,{role:`status`,"aria-live":`polite`,children:[(0,U.jsxs)(ei,{"aria-hidden":`true`,children:[(0,U.jsx)(ti,{}),(0,U.jsx)(ti,{}),(0,U.jsx)(ti,{})]}),(0,U.jsx)(ni,{children:`This may take a few minutes. You can keep building out your agent.`})]}):t===`ready`?(0,U.jsxs)(ri,{children:[(0,U.jsx)(v,{"aria-hidden":`true`}),(0,U.jsx)(ii,{children:e}),(0,U.jsx)(ai,{type:`button`,onClick:i,"aria-label":`Remove ${e}`,children:(0,U.jsx)(Yn,{})})]}):(0,U.jsx)(Zr,{type:`button`,$active:n,onClick:r,onDragOver:a,onDragLeave:o,onDrop:s,children:`Drag and drop policies here.`})}function Ii({onClose:e,onComplete:t,onDoneForNow:n}){let[r,i]=(0,N.useState)(1),[a,o]=(0,N.useState)(Dr[0].id),[s,c]=(0,N.useState)({}),[l,u]=(0,N.useState)({}),[d,f]=(0,N.useState)(!1),[p,m]=(0,N.useState)([]),[h,g]=(0,N.useState)([]),[_,y]=(0,N.useState)(`workflows`),[b,x]=(0,N.useState)(!1),C=(0,N.useRef)([]),w=(0,N.useRef)(()=>{}),T=Dr.find(e=>e.id===a)||Dr[0],ee=T.addOns||kr,te=s[a]||{},E=l[a]||`empty`,D=p.includes(a),O=h.includes(a),k=(e,t)=>u(n=>({...n,[e]:t})),A=()=>{b?t?.():e?.()};w.current=A,(0,N.useEffect)(()=>{let e=e=>{e.key===`Escape`&&w.current()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,N.useEffect)(()=>()=>{C.current.forEach(e=>window.clearTimeout(e))},[]);let j=e=>{c(t=>{let n=t[a]||{};return{...t,[a]:{...n,[e]:!n[e]}}})},ne=()=>{let e=a;f(!1),k(e,`processing`);let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?800:Er(jr),n=window.setTimeout(()=>{u(t=>t[e]===`processing`?{...t,[e]:`ready`}:t)},t);C.current.push(n)};return(0,P.createPortal)((0,U.jsx)(Fr,{onMouseDown:A,children:_===`test`?(0,U.jsx)(Cr,{test:T.test,onClose:A,onDoneForNow:()=>{n?n():A()},onBackToWorkflow:()=>y(`workflows`),onBuildNextWorkflow:()=>{let e=a;x(!0),m(t=>t.includes(e)?t:[...t,e]);let t=Dr.findIndex(t=>t.id===e);o(Dr[Math.min(t+1,Dr.length-1)].id),i(1),y(`workflows`)}}):(0,U.jsxs)(Ir,{role:`dialog`,"aria-labelledby":`retail-workflows-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,U.jsxs)(Lr,{children:[(0,U.jsx)(Rr,{children:(0,U.jsxs)(zr,{children:[(0,U.jsxs)(Br,{children:[`Step `,r,` of 2`]}),r===1?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Vr,{id:`retail-workflows-title`,children:`Give it some retail skills`}),(0,U.jsx)(Hr,{children:`Show your AI agent how to handle your most common retail requests.`}),(0,U.jsx)(Ur,{children:Dr.map(e=>{let t=p.includes(e.id);return(0,U.jsxs)(Wr,{type:`button`,$selected:e.id===a,onClick:()=>{o(e.id),e.preview&&i(2)},children:[(0,U.jsx)(Gr,{"aria-hidden":`true`,$added:t,children:t?(0,U.jsx)(Xn,{}):(0,U.jsx)(v,{})}),(0,U.jsxs)(qr,{children:[(0,U.jsx)(Jr,{children:e.title}),t?(0,U.jsx)(Kr,{children:`Added`}):null]})]},e.id)})})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Vr,{id:`retail-workflows-title`,children:T.stepTitle||T.title}),(0,U.jsx)(Hr,{children:T.description||Or}),(0,U.jsx)(Yr,{children:`Add your policies (optional)`}),(0,U.jsx)(Xr,{children:`Give it existing documentation so it does it your way.`}),(0,U.jsx)(Fi,{docName:T.doc||Ar,docState:E,isDragOver:d,onPopulate:ne,onClear:()=>{k(a,`empty`)},onDragOver:e=>{e.preventDefault(),f(!0)},onDragLeave:()=>f(!1),onDrop:e=>{e.preventDefault(),ne()}}),(0,U.jsxs)(oi,{children:[(0,U.jsx)(Yr,{children:`Add related workflows (optional)`}),(0,U.jsx)(Hr,{children:`Get your AI agent to handle more.`}),ee.map(e=>{let t=!!te[e.id];return(0,U.jsxs)(si,{role:`checkbox`,"aria-checked":t,tabIndex:0,onClick:()=>j(e.id),onKeyDown:t=>{(t.key===` `||t.key===`Enter`)&&(t.preventDefault(),j(e.id))},children:[(0,U.jsx)(ci,{$checked:t,"aria-hidden":`true`,children:t?(0,U.jsx)(S,{}):null}),(0,U.jsxs)(`span`,{children:[(0,U.jsx)(li,{children:e.title}),(0,U.jsx)(ui,{children:e.description})]})]},e.id)})]})]})]})}),(0,U.jsxs)(vi,{children:[(0,U.jsx)(yi,{type:`button`,onClick:A,"aria-label":`Close`,children:(0,U.jsx)(_e,{})}),(0,U.jsx)(bi,{children:`Retail workflow`}),(0,U.jsx)(Pi,{workflow:T,addons:te,docState:E,onPublish:()=>{if(p.includes(a)||h.includes(a))return;let e=a;g(t=>t.includes(e)?t:[...t,e]);let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?800:Er(Mr),n=window.setTimeout(()=>{m(t=>t.includes(e)?t:[...t,e]),g(t=>t.filter(t=>t!==e))},t);C.current.push(n)},isPublishing:O,isPublished:D})]})]}),(0,U.jsxs)(di,{children:[(0,U.jsx)(pi,{type:`button`,onClick:A,children:`Close`}),(0,U.jsx)(fi,{children:r===1?(0,U.jsx)(mi,{type:`button`,onClick:()=>i(2),children:`Next`}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(pi,{type:`button`,onClick:()=>i(1),children:`Back`}),D?(0,U.jsx)(hi,{type:`button`,onClick:()=>{x(!0),y(`test`)},children:`Test your AI agent again`}):(0,U.jsx)(qn,{content:`Please save before testing in your AI agent.`,placement:`top`,type:`dark`,zIndex:1100,children:(0,U.jsx)(_i,{children:(0,U.jsx)(gi,{type:`button`,disabled:!0,children:`Test your AI agent again`})})})]})})]})]})}),document.body)}var Li=(0,N.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:1.25,d:`M3 9l3 3 7-7`})]})),Ri=(0,N.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M1.74 3.86c.56-.84 1.28-1.56 2.12-2.12M.65 9.51C.55 9.02.5 8.52.5 8c0-.51.05-1.01.15-1.5m3.21 7.75a7.474 7.474 0 01-2.11-2.12m7.76 3.22c-.49.1-.99.15-1.51.15-.51 0-1.02-.05-1.5-.15m7.76-3.21c-.56.84-1.28 1.56-2.12 2.12m3.21-7.76c.1.48.15.99.15 1.5s-.05 1.02-.15 1.5m-3.22-7.76c.84.56 1.57 1.28 2.13 2.12M6.5.65C6.98.55 7.49.5 8 .5s1.02.05 1.5.15`})]})),zi=``+new URL(`retail-done-illustration-C1JnXxge.png`,import.meta.url).href,Bi=[`Set up support channels`,`Added automated refund workflows`,`Added order management and tracking`,`Added returns and exchanges workflows`],Vi=[`Expand knowledge base`,`Add more automated retail workflows`],Hi=m`
  from { opacity: 0; }
  to { opacity: 1; }
`,Ui=m`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Wi=p.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  animation: ${Hi} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Gi=p.div`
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
  animation: ${Ui} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ki=p.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 448px;
  background: #eff9e6;
  overflow: hidden;
`,qi=p.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 410px;
  max-width: 100%;
  padding: 48px 40px;
  flex-shrink: 0;
`,Ji=p.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: #2f3941;
`,Yi=p.p`
  margin: 0 0 32px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3941;
`,Xi=p.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,Zi=p.li`
  display: flex;
  align-items: flex-start;
  gap: 11px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  font-weight: ${({$done:e})=>e?600:400};
  color: #2f3941;
`,Qi=p.span`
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
`,$i=p.span`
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
`,ea=p.img`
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
`,ta=p.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 24px 48px 24px 40px;
  background: #fff;
`,na=p.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  max-width: 562px;
  margin-right: auto;
`,ra=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: #2f3941;
`,ia=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3941;
`,aa=p.button`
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
`,oa=p.button`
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
`;function sa({onSeePlans:e,onKeepExploring:t,onClose:n}){let r=(0,N.useRef)(n);return r.current=n,(0,N.useEffect)(()=>{let e=e=>{e.key===`Escape`&&r.current?.()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,P.createPortal)((0,U.jsx)(Wi,{onMouseDown:n,children:(0,U.jsxs)(Gi,{role:`dialog`,"aria-labelledby":`retail-done-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,U.jsxs)(Ki,{children:[(0,U.jsxs)(qi,{children:[(0,U.jsx)(Ji,{id:`retail-done-title`,children:`Look at that, you built an AI agent`}),(0,U.jsx)(Yi,{children:`See how quick that was? You can always change things in the Admin Center later on.`}),(0,U.jsxs)(Xi,{children:[Bi.map(e=>(0,U.jsxs)(Zi,{$done:!0,children:[(0,U.jsx)(Qi,{"aria-hidden":`true`,children:(0,U.jsx)(Li,{})}),e]},e)),Vi.map(e=>(0,U.jsxs)(Zi,{children:[(0,U.jsx)($i,{"aria-hidden":`true`,children:(0,U.jsx)(Ri,{})}),e]},e))]})]}),(0,U.jsx)(ea,{src:zi,alt:``})]}),(0,U.jsxs)(ta,{children:[(0,U.jsxs)(na,{children:[(0,U.jsx)(ra,{children:`Great progress, there’s more to see ahead`}),(0,U.jsx)(ia,{children:`Everything you’ve done is safely saved. You can go forth and explore Zendesk and when you’re ready to improve your AI agent, jumping back in will be smooth and easy.`})]}),(0,U.jsx)(aa,{type:`button`,onClick:e,children:`See plan options`}),(0,U.jsx)(oa,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})}),document.body)}var q=h,J={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},ca=q.white,la=q.white;q.white,q.white;var Y=`cubic-bezier(0.16, 1, 0.3, 1)`,ua=`cubic-bezier(0.33, 0, 0.2, 1)`,X=360,da=720,fa=1e3,pa=216,ma=392,ha=`100%`,ga=i`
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
`;m`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`;var _a=m`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,va=m`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ya=560,ba=m`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,xa=m`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Sa=m`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,Ca=m`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,wa=m`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Ta=p.div`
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
`,Ea=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,Da=p.section`
  margin-bottom: 40px;
`,Oa=p.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,ka=p(_)`
  width: 18px;
  height: 18px;
  color: ${J.accent};
  flex-shrink: 0;
`,Aa=p.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,ja=p.button`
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
`;function Ma(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function Na({children:e}){let t=Ma();return(0,U.jsx)(ja,{type:`button`,onMouseMove:t,children:e})}var Pa=p.span`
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
`;function Fa({children:e,icon:t,...n}){let r=Ma();return(0,U.jsxs)(ja,{type:`button`,onMouseMove:r,...n,children:[t&&(0,U.jsx)(Pa,{children:(0,U.jsx)(t,{"aria-hidden":`true`})}),e]})}var Ia=p.button`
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
`;function La({children:e,icon:t,...n}){return(0,U.jsxs)(Ia,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,U.jsx)(t,{"aria-hidden":`true`}),e]})}var Ra=p.div`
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
`,za=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Ba=p.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,Va=p.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,Ha=p.div`
  height: 100%;
  background: ${J.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ua=p(M)`
  && {
    margin: 0;
    color: ${J.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,Wa=p.div`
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
`,Ga=p.div`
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
`,Ka=p.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
`,qa=p.div`
  position: absolute;
  left: 0;
  width: ${ha};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?la:ca};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${X}ms ${Y},
    height ${X}ms ${Y};

  ${({$wiping:e})=>e&&t`
      animation: ${_a} ${da}ms ${ua} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,Ja=p.div`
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
`,Ya=p.div`
  position: absolute;
  left: 0;
  top: ${({$top:e,$height:t})=>e+t/2}px;
  transform: translate(-50%, -50%);
  width: ${pa}px;
  height: ${pa}px;
  pointer-events: none;
  z-index: 1;
  opacity: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,Xa=p.button`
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
`,Za=p.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${va} ${X}ms ${Y} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Qa=p.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${X}ms ${Y};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,$a=p.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 32px;
`,eo=p.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${va} ${X}ms ${Y} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,to=p.span`
  display: inline-flex;
  transition: transform ${X}ms ${Y};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,no=p.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&t`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,ro=p.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,io=p.span`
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

  ${({$done:e})=>e&&t`
      animation: ${wa} 0.32s ${Y} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,ao=p.span`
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
`,oo=p.button`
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
`,so=p(oo)`
  height: 40px;
  padding: 10px 16px;
  background: ${J.emphasis};
  color: ${q.white};
`,co=p(oo)`
  background: transparent;
  color: ${J.emphasis};
`,lo=p.button`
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
`,uo=p.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,fo=p.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
  white-space: nowrap;
`,po=p.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${J.eyebrowFg};
  white-space: nowrap;
`,mo=m`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,ho=m`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,go=p.div`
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
  animation: ${({$closing:e})=>e?t`
          ${ho} 0.22s ease-in both
        `:t`
          ${mo} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,_o=p.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${J.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,vo=p.div`
  flex: 1 1 0;
  min-width: 0;
`,yo=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${J.successFg};
`,bo=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
`,xo=p.button`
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
`,So=3200,Co=220;function wo({onDismiss:e}){let[t,n]=(0,N.useState)(!1);return(0,N.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),So);return()=>window.clearTimeout(e)},[]),(0,N.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,Co);return()=>window.clearTimeout(n)},[t,e]),(0,U.jsxs)(go,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,U.jsx)(_o,{"aria-hidden":`true`,children:(0,U.jsx)(y,{})}),(0,U.jsxs)(vo,{children:[(0,U.jsx)(yo,{children:`Copied email to clipboard`}),(0,U.jsx)(bo,{children:`Send an email to see how your support is shaping up`})]}),(0,U.jsx)(xo,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,U.jsx)(_e,{})})]})}var To={primary:so,basic:co};function Eo(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,U.jsx)(La,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,U.jsx)(Fa,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,U.jsxs)(lo,{type:`button`,onClick:e.onClick,...t,children:[(0,U.jsx)(Ce,{"aria-hidden":`true`}),(0,U.jsxs)(uo,{children:[(0,U.jsx)(fo,{children:e.label}),(0,U.jsx)(po,{children:e.sublabel})]})]},e.label);let n=To[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,U.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,U.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,U.jsx)(i,{"aria-hidden":`true`})]},e.label)}function Do(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,U.jsxs)(ko,{children:[t&&(0,U.jsxs)(Ao,{children:[(0,U.jsx)(jo,{children:`For admins like you`}),Eo(t)]}),n&&(0,U.jsxs)(Ao,{children:[(0,U.jsx)(jo,{children:`For your team`}),Eo(n)]})]})}var Oo=(0,N.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},m=(0,U.jsxs)(ro,{"data-accordion-chrome":!0,$open:t,children:[t?(0,U.jsx)(D,{isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,U.jsx)(j,{style:{margin:0,color:J.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,U.jsx)(M,{style:{margin:0,color:J.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,U.jsxs)(Ja,{ref:d,"data-v6-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[(0,U.jsxs)(no,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,U.jsx)(io,{"data-accordion-control":!0,$done:n,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},onKeyDown:e=>p(e,e=>{n?t?u(e):l():u(e)}),"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,U.jsx)(x,{"aria-hidden":`true`}):(0,U.jsx)(Te,{"aria-hidden":`true`})}),m,(0,U.jsx)(ao,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),l()},onKeyDown:e=>p(e,()=>l()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,U.jsx)(to,{$open:t,"aria-hidden":`true`,children:(0,U.jsx)(re,{})})})]}),(0,U.jsx)(Qa,{$open:t,children:(0,U.jsxs)($a,{children:[t&&s.length>0&&(0,U.jsx)(eo,{children:c===`copilot-columns`?Do(s):s.map(e=>Eo(e))}),t&&(0,U.jsx)(Za,{children:(0,U.jsx)(Xa,{type:`button`,onClick:u,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),ko=p.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
  width: 100%;
`,Ao=p.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
`,jo=p.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
`,Mo=p.div`
  position: relative;
  flex: 0 0 ${ma}px;
  width: ${ma}px;
  min-width: ${ma}px;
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
`,No=p.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${ya}ms ${Y}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Po=p.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,Fo=p.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e})=>e?t`${e} ${X}ms ${Y} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function Io(e,t){return e&&t?J.green100:J.blue200}var Lo=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],Ro={"ai-agent":E,knowledge:pe,copilot:ke,default:De},zo={"ai-agent":ue,knowledge:A,copilot:`Copilot knowledge illustration`},Bo=`support@joescoffee.zendesk.com`;function Vo(e){return e?[{label:`Ask AI agent customer questions`,icon:Ee,variant:`primary`}]:[{label:`Create an AI agent`,icon:Ee,variant:`primary`}]}function Ho(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function Uo(e){return e?`Your AI agent can handle retail requests from start to finish.`:`Show your AI agent how to handle returns, orders, deliveries, and more.`}function Wo(e,t=!1){return e.id===`ai-agent`?Ho(t):e.id===`retail-workflows`?Uo(t):e.description}var Z=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:Ee,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:we,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`retail-workflows`,title:`Give it some retail skills`,description:`Show your AI agent how to handle returns, orders, deliveries, and more.`,actions:[{label:`Add retail workflows`,icon:Jn,variant:`primary`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:xe,variant:`primary`},{label:`Share support email`,sublabel:Bo,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:Se,variant:`primary`}]}],Go=Z.length;function Ko(e){return e?Z.findIndex(t=>t.id===e):-1}function qo(e){return e===`knowledge`}function Jo(e){return e===`copilot`}var Yo=`idle`;function Xo(e,t){return e&&t?t:Yo}function Zo(e){return e===Yo?Oe:Ro[e]||Ro.default}function Qo(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v6-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function $o({aiGlowOpen:e,openRowDone:t}){return e?(0,U.jsx)(Ya,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,U.jsx)(`img`,{src:t?Ae:je,alt:``})}):null}function es({taskId:e,active:t,done:n}){let r=Xo(t,e),i=(0,N.useRef)(r),a=(0,N.useRef)(!0),[o,s]=(0,N.useState)(!1),[c,l]=(0,N.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,N.useEffect)(()=>{s(!0)},[]),(0,N.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=Ko(e===Yo?null:e),n=Ko(r===Yo?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),l({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===Yo});let s=window.setTimeout(()=>{l({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},X);return()=>window.clearTimeout(s)},[r]);let u=Io(t,n),d=c.incomingVisualKey??r,f=d===Yo,p=qo(d),m=Jo(d),h=c.direction>0?ba:xa,g=c.direction>0?Sa:Ca;return(0,U.jsxs)(Mo,{"aria-hidden":`true`,children:[(0,U.jsx)(No,{$color:u,$animate:o}),(0,U.jsxs)(Po,{children:[c.outgoingVisualKey&&(0,U.jsx)(Fo,{$layered:!0,$idleVisual:c.outgoingVisualKey===Yo,$copilotVisual:Jo(c.outgoingVisualKey),$knowledgeVisual:qo(c.outgoingVisualKey),$animation:g,src:Zo(c.outgoingVisualKey),alt:``}),d&&(0,U.jsx)(Fo,{$layered:!!c.outgoingVisualKey,$idleVisual:f,$copilotVisual:m,$knowledgeVisual:p,$animation:c.outgoingVisualKey||c.animateEnter?h:void 0,src:Zo(d),alt:f?``:zo[d]??``})]})]})}function ts(){let e=Z[0];return(0,U.jsx)(Oo,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:Wo(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function ns({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,N.useRef)(e).current,a=r&&!i,[o,s]=(0,N.useState)(()=>r?null:Z[0].id),[c,l]=(0,N.useState)({}),[u,d]=(0,N.useState)(null),[f,p]=(0,N.useState)(null),[m,h]=(0,N.useState)(!1),g=(0,N.useRef)(c),_=(0,N.useRef)(0),v=(0,N.useRef)(null),[y,b]=(0,N.useState)(null),[x,S]=(0,N.useState)(null),C=(0,N.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),w=(0,N.useCallback)(()=>{let e=v.current,{openRowGradient:t,aiGlowOpen:n}=Qo(e,o);b(t),S(n)},[o]);(0,N.useEffect)(()=>{g.current=c},[c]),(0,N.useEffect)(()=>()=>window.clearTimeout(_.current),[]),(0,N.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),da);return()=>window.clearTimeout(e)},[u]),(0,N.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let ee=o?C(o):!1,E=e=>{s(t=>t===e?null:e)},k=(0,N.useCallback)(e=>{g.current[e]||(s(e),d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(_.current),_.current=window.setTimeout(()=>{let t=g.current,n=Z.findIndex(t=>t.id===e),r=[...Z.slice(n+1),...Z.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},fa))},[]),A=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(_.current),d(null),l(t=>({...t,[e]:!1})),s(e);return}k(e)},re=()=>p(null),ie=()=>{p(null),k(`retail-workflows`)},ae=()=>{p(null),fe(!0)},se=Z.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),ce=se===Go,[le,ue]=(0,N.useState)(!1),[de,fe]=(0,N.useState)(!1),[pe,M]=(0,N.useState)(null),[he,_e]=(0,N.useState)(!1),[ve,ye]=(0,N.useState)(!1),be=(0,N.useRef)(!1);(0,N.useEffect)(()=>{ce&&!be.current&&(be.current=!0,ue(!0))},[ce]);let xe=(0,N.useCallback)(()=>{ue(!1),M(`success`),_e(!0)},[]),Se=(0,N.useCallback)(()=>{fe(!1),M(`retail`),_e(!0)},[]),Ce=(0,N.useCallback)(()=>{fe(!1),k(`retail-workflows`)},[k]),we=(0,N.useCallback)(()=>{ue(!1),ye(!0)},[]),Te=(0,N.useCallback)(()=>{_e(!1),pe===`retail`?fe(!0):ue(!0),M(null)},[pe]),Ee=(0,N.useCallback)(()=>{_e(!1),ye(!0)},[]);(0,N.useLayoutEffect)(()=>{w();let e=v.current;if(!e)return;let t=o?e.querySelector(`[data-v6-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(w);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,w),()=>{n.disconnect(),window.removeEventListener(`resize`,w)}},[o,w,i,t,u,c]);let De=(0,N.useCallback)(async()=>{try{await navigator.clipboard.writeText(Bo)}catch{let e=document.createElement(`textarea`);e.value=Bo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}h(!0)},[]),Oe=(0,N.useCallback)(()=>h(!1),[]),ke=(e,t=!1)=>(e.id===`ai-agent`?Vo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>p(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>p(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>p(`articles`)}:e.id===`retail-workflows`&&t.label===`Add retail workflows`?{...t,onClick:()=>p(`retail-workflows`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>p(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:De}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>p(`invite-team`)}:t),Ae=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,U.jsx)(Oo,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:Wo(e,!1),actions:ke(e,!1),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>A(e.id,t)},e.id);if(s&&i)return(0,U.jsx)(Oo,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:Wo(e,!0),actions:ke(e,!0),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>A(e.id,t)},e.id);let l=!a&&o===e.id,d=e.id===`ai-agent`?C(`ai-agent`):!!c[e.id];return(0,U.jsx)(Oo,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:Wo(e,d),actions:ke(e,d),actionsLayout:e.layout,onToggle:()=>E(e.id),onToggleDone:t=>A(e.id,t)},e.id)},je=a&&o===`ai-agent`,Me=je?`ai-agent`:o,Ne=je||!a&&!!o,Pe=je?!1:Me?C(Me):!1;return ve?(0,U.jsx)(Fs,{}):(0,U.jsxs)(Ta,{"aria-label":`Launchpad`,children:[(0,U.jsx)(ga,{}),(0,U.jsx)(os,{}),(0,U.jsx)(ss,{}),(0,U.jsxs)(`section`,{children:[(0,U.jsxs)(Ra,{children:[(0,U.jsxs)(za,{children:[(0,U.jsx)(D,{tag:`h2`,style:{margin:0,color:J.defaultFg},children:`Set up your trial essentials`}),(0,U.jsx)(j,{style:{margin:0,color:J.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,U.jsxs)(Ba,{children:[(0,U.jsxs)(Ua,{children:[se,` of `,Go,` completed`]}),(0,U.jsx)(Va,{children:(0,U.jsx)(Ha,{style:{width:`${se/Go*100}%`}})})]})]}),(0,U.jsxs)(Wa,{children:[(0,U.jsxs)(Ga,{ref:v,children:[(0,U.jsx)($o,{aiGlowOpen:x,openRowDone:ee}),y&&u===o&&(0,U.jsx)(qa,{$top:y.top,$height:y.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,U.jsx)(Ka,{"data-v6-accordion":!0,children:Z.map(e=>Ae(e))})]}),(0,U.jsx)(es,{taskId:Me,active:Ne,done:Pe})]})]}),f===`articles`&&(0,U.jsx)(ge,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>p(null),onResolved:()=>p(null)}),f===`add`&&(0,U.jsx)(oe,{onClose:()=>p(null)}),f===`retail-workflows`&&(0,U.jsx)(Ii,{onClose:re,onComplete:ie,onDoneForNow:ae}),f===`ask-agent`&&(0,U.jsx)(ne,{onClose:()=>p(null)}),f===`connect-email`&&(0,U.jsx)(O,{onClose:()=>p(null)}),f===`invite-team`&&(0,U.jsx)(T,{onClose:()=>p(null)}),de&&!he&&(0,U.jsx)(sa,{onSeePlans:Se,onKeepExploring:Ce,onClose:()=>fe(!1)}),le&&!he&&(0,U.jsx)(te,{onSeePlans:xe,onKeepExploring:we,onClose:()=>ue(!1)}),he&&(0,U.jsx)(me,{onNotNow:Ee,onClose:Te}),m&&(0,P.createPortal)((0,U.jsx)(wo,{onDismiss:Oe}),document.body)]})}var rs=()=>Object.fromEntries(Z.map(e=>[e.id,!0]));function is(){let[e,t]=(0,N.useState)(null),[n,r]=(0,N.useState)(rs),[i,a]=(0,N.useState)(null),[o,s]=(0,N.useState)(null),[c,l]=(0,N.useState)(!1),u=(0,N.useRef)(null),[d,f]=(0,N.useState)(null),[p,m]=(0,N.useState)(null),h=(0,N.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=Qo(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,N.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),da);return()=>window.clearTimeout(e)},[i]),(0,N.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v6-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},y=(0,N.useCallback)(async()=>{try{await navigator.clipboard.writeText(Bo)}catch{let e=document.createElement(`textarea`);e.value=Bo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,N.useCallback)(()=>l(!1),[]),x=(e,t=!1)=>(e.id===`ai-agent`?Vo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`retail-workflows`&&t.label===`Add retail workflows`?{...t,onClick:()=>s(`retail-workflows`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(ga,{}),(0,U.jsxs)(Wa,{children:[(0,U.jsxs)(Ga,{ref:u,children:[(0,U.jsx)($o,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,U.jsx)(qa,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,U.jsx)(Ka,{"data-v6-accordion":!0,children:Z.map(t=>{let r=!!n[t.id];return(0,U.jsx)(Oo,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:Wo(t,r),actions:x(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,U.jsx)(es,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,U.jsx)(ge,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,U.jsx)(oe,{onClose:()=>s(null)}),o===`retail-workflows`&&(0,U.jsx)(Ii,{onClose:()=>s(null)}),o===`ask-agent`&&(0,U.jsx)(ne,{onClose:()=>s(null)}),o===`connect-email`&&(0,U.jsx)(O,{onClose:()=>s(null)}),o===`invite-team`&&(0,U.jsx)(T,{onClose:()=>s(null)}),c&&(0,P.createPortal)((0,U.jsx)(wo,{onDismiss:b}),document.body)]})}var as=Ta;function os(){return(0,U.jsxs)(Ea,{children:[(0,U.jsx)(M,{style:{margin:0,color:J.eyebrowFg},children:`Launchpad`}),(0,U.jsx)(de,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:J.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function ss(){return(0,U.jsxs)(Da,{children:[(0,U.jsxs)(Oa,{children:[(0,U.jsx)(D,{style:{margin:0,color:J.defaultFg},children:`Get help from admin copilot`}),(0,U.jsx)(ka,{"aria-hidden":`true`})]}),(0,U.jsx)(Aa,{children:Lo.map(e=>(0,U.jsx)(Na,{children:e},e))})]})}var cs=h,Q={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},ls=1800,us=110,ds=`cubic-bezier(0.16, 1, 0.3, 1)`,fs=392,ps=m`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ms=p.section`
  animation: ${ps} 0.55s ${ds} both;
  animation-delay: ${({$index:e=0})=>e*us}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,hs=p.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,gs=p.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,_s=p.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${Q.cardBorder};
  border-radius: 16px;
  background: ${cs.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,vs=p.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,ys=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,bs=p.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,xs=p.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Ss=p.div`
  display: flex;
  border-bottom: 1px solid ${Q.cardBorder};
`,Cs=p.button`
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
`,ws=p.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${cs.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,Ts=p.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${Q.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${cs.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${Q.cardBorder};
    border-bottom: none;
  }
`,Es=p.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Q.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,Ds=p.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,Os=p(M)`
  && {
    margin: 0;
    color: ${Q.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,ks=p.button`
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
  color: ${cs.grey[600]};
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
`,As=p.div`
  flex: 0 0 ${fs}px;
  width: ${fs}px;
  min-width: ${fs}px;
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
`,js=[`{More stuff}`,`Trial essentials`];js[0];var Ms=js[1],Ns=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function Ps(){let[e,t]=(0,N.useState)(js[0]);return(0,U.jsxs)(as,{"aria-label":`Launchpad`,children:[(0,U.jsx)(ms,{$index:0,children:(0,U.jsx)(os,{})}),(0,U.jsxs)(hs,{children:[(0,U.jsx)(ms,{$index:1,children:(0,U.jsx)(ss,{})}),(0,U.jsx)(ms,{$index:2,children:(0,U.jsxs)(gs,{children:[(0,U.jsx)(D,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Team performance`}),(0,U.jsxs)(_s,{children:[(0,U.jsx)(vs,{children:(0,U.jsx)(ie,{"aria-hidden":`true`})}),(0,U.jsxs)(ys,{children:[(0,U.jsx)(j,{isBold:!0,style:{margin:0,color:Q.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,U.jsx)(j,{style:{margin:0,color:Q.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,U.jsx)(ms,{$index:3,children:(0,U.jsxs)(gs,{children:[(0,U.jsx)(bs,{children:(0,U.jsxs)(xs,{children:[(0,U.jsx)(D,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Keep exploring`}),(0,U.jsx)(M,{style:{margin:0,color:Q.descFg},children:`Get the most out of your x-day trial`})]})}),(0,U.jsx)(Ss,{role:`tablist`,children:js.map(n=>(0,U.jsx)(Cs,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===Ms?(0,U.jsx)(is,{}):(0,U.jsxs)(ws,{children:[(0,U.jsx)(Ts,{children:Ns.map(e=>(0,U.jsxs)(Es,{children:[(0,U.jsxs)(Ds,{children:[(0,U.jsx)(j,{style:{margin:0,color:Q.defaultFg},children:e.title}),(0,U.jsx)(Os,{children:e.subtitle})]}),(0,U.jsx)(ks,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,U.jsx)(re,{"aria-hidden":`true`})})]},e.id))}),(0,U.jsx)(As,{"aria-hidden":`true`,children:(0,U.jsx)(`img`,{src:De,alt:``})})]})]})})]})]})}function Fs(){let[e,t]=(0,N.useState)(!1);return(0,N.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),ls);return()=>window.clearTimeout(e)},[]),e?(0,U.jsx)(Ps,{}):(0,U.jsx)(ce,{})}var Is=h,$={titleFg:`#2f3941`,descFg:`#5c6970`,labelFg:`#2f3941`,linkFg:`#1f73b7`,emphasis:`#2f3130`,inputBorder:`#d8dcde`,inputFocusBorder:`#1f73b7`,placeholderFg:`#68737d`,footerBorder:`#e8eaec`,logoFg:`#03363d`,successFg:`#037f52`,spinnerTrack:`rgba(41, 50, 57, 0.16)`,heroGradient:`linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)`},Ls=m`
  from { opacity: 0; }
  to { opacity: 1; }
`,Rs=m`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,zs=p.div`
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
  animation: ${Ls} 0.24s ease-out both;

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Bs=p.div`
  display: flex;
  width: 100%;
  max-width: 880px;
  min-height: 560px;
  flex-shrink: 0;
  box-sizing: border-box;
  background: ${Is.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${Rs} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    flex-direction: column;
    min-height: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Vs=p.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,Hs=p.div`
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
`,Us=p.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 860px) {
    gap: 10px;
  }
`,Ws=p.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${$.titleFg};
`,Gs=p.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.descFg};
`,Ks=p.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`,qs=p.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${$.labelFg};
`,Js=p.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  padding: 10px 12px;
  border: 1px solid ${$.inputBorder};
  border-radius: 4px;
  background: ${Is.white};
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
`,Ys=p.button`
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
`,Xs=p.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${$.footerBorder};
`,Zs=p.button`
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
`,Qs=p.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 64px;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${$.emphasis};
  color: ${Is.white};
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
`,$s=m`
  0%, 80%, 100% { opacity: 0.28; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`,ec=p.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 24px;
  height: 24px;
`,tc=p.span`
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: ${Is.white};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${$s} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`,nc=p(Xs)`
  gap: 12px;
`,rc=p.div`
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
`,ic=p.div`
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
`,ac=p(ic)`
  display: none;

  @media (max-width: 860px) {
    display: block;
    max-width: none;
    width: 100%;
    max-height: 140px;
    aspect-ratio: 2 / 1;
    border-radius: 12px;
  }
`,oc=p.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,sc=p.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 600px;
  box-sizing: border-box;
  padding: 32px 40px 40px;
  background: ${Is.white};
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  animation: ${Rs} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 480px) {
    padding: 24px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,cc=p.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Is.black};
`,lc=p.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 21px;
`,uc=m`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,dc=p.li`
  display: flex;
  align-items: center;
  gap: 12px;
  animation: ${uc} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,fc=p.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 16px;
`,pc=m`
  to { transform: rotate(360deg); }
`,mc=p.span`
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid ${$.spinnerTrack};
  border-top-color: ${$.successFg};
  animation: ${pc} 0.7s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,hc=p.span`
  display: inline-flex;
  color: ${$.successFg};

  svg {
    width: 16px;
    height: 16px;
  }
`,gc=p.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.titleFg};

  strong {
    font-weight: 700;
  }
`,_c=p.ul`
  list-style: none;
  margin: 4px 0 0;
  padding: 8px 0 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,vc=p.li`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  font-style: italic;
  color: ${$.descFg};
  animation: ${uc} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,yc=3e4,bc=[`Commerce agent`,`“Where is my order” agent`,`Returns, refunds, and exchanges`];function xc({onComplete:e}){let t=[`Setting up support channels for your customers`,`Creating views and ticket fields related to your business`,(0,U.jsxs)(U.Fragment,{children:[`Creating starter `,(0,U.jsx)(`strong`,{children:`retail`}),` workflows to automate 35% of your contacts`]})],[n,r]=(0,N.useState)(()=>t.map(()=>`hidden`)),[i,a]=(0,N.useState)(0),o=(0,N.useRef)(e);return(0,N.useEffect)(()=>{o.current=e}),(0,N.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=e?800:Er(yc),i=e?120:Er(5e3),s=e?20:Er(400),c=e?640:Er(26e3),l=s+3*i,u=i;r(t.map(()=>`hidden`)),a(0);let d=[];return t.forEach((e,n)=>{let a=s+n*i,o=n===t.length-1?c:a+i;d.push(setTimeout(()=>{r(e=>{let t=[...e];return t[n]=`loading`,t})},a)),d.push(setTimeout(()=>{r(e=>{let t=[...e];return t[n]=`done`,t})},o))}),bc.forEach((e,t)=>{d.push(setTimeout(()=>{a(e=>Math.max(e,t+1))},l+t*u))}),d.push(setTimeout(()=>{o.current?.()},n)),()=>d.forEach(clearTimeout)},[]),(0,U.jsxs)(sc,{role:`dialog`,"aria-labelledby":`retail-loading-title`,"aria-busy":`true`,children:[(0,U.jsx)(cc,{id:`retail-loading-title`,children:`Setting up your Zendesk trial`}),(0,U.jsx)(lc,{children:t.map((e,t)=>n[t]===`hidden`?null:(0,U.jsxs)(dc,{style:{alignItems:`flex-start`,flexWrap:`wrap`},children:[(0,U.jsx)(fc,{"aria-hidden":`true`,children:n[t]===`done`?(0,U.jsx)(hc,{children:(0,U.jsx)(ve,{})}):(0,U.jsx)(mc,{})}),(0,U.jsxs)(`div`,{children:[(0,U.jsx)(gc,{children:e}),t===2&&i>0&&(0,U.jsx)(_c,{children:bc.slice(0,i).map(e=>(0,U.jsx)(vc,{children:e},e))})]})]},t))})]})}var Sc=5e3;function Cc(){return(0,U.jsxs)(ec,{"aria-hidden":`true`,children:[(0,U.jsx)(tc,{}),(0,U.jsx)(tc,{}),(0,U.jsx)(tc,{})]})}function wc({onComplete:e,onSkip:t}){let[n,r]=(0,N.useState)(`https://www.forgeathletics.com`),[i,a]=(0,N.useState)(`welcome`),[o,s]=(0,N.useState)(!1);(0,N.useEffect)(()=>{if(!o)return;let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?400:Er(Sc),t=setTimeout(()=>{s(!1),a(`retail`)},e);return()=>clearTimeout(t)},[o]);let c=()=>{!n.trim()||o||s(!0)};if(i===`loading`)return(0,P.createPortal)((0,U.jsx)(zs,{children:(0,U.jsx)(xc,{onComplete:e})}),document.body);let l=i===`retail`;return(0,P.createPortal)((0,U.jsx)(zs,{children:(0,U.jsxs)(Bs,{role:`dialog`,"aria-labelledby":l?`trial-retail-title`:`trial-welcome-title`,"aria-busy":o,children:[(0,U.jsxs)(Vs,{children:[(0,U.jsx)(Hs,{children:l?(0,U.jsxs)(Us,{children:[(0,U.jsx)(Ws,{id:`trial-retail-title`,children:`Based on your website, your business is in retail. Does this look right?`}),(0,U.jsx)(ac,{children:(0,U.jsx)(oc,{src:ye,alt:`Two people smiling while looking at a phone together`})}),(0,U.jsx)(Gs,{children:`We’ll set you up with best-practice workflows for businesses in your industry.`})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(Us,{children:[(0,U.jsx)(Ws,{id:`trial-welcome-title`,children:`Let’s get your Zendesk ready`}),(0,U.jsx)(ac,{children:(0,U.jsx)(oc,{src:ye,alt:`Two people smiling while looking at a phone together`})}),(0,U.jsx)(Gs,{children:`Just add your website and we’ll customize your trial with tickets and info that match what you do.`})]}),(0,U.jsxs)(Ks,{children:[(0,U.jsx)(qs,{htmlFor:`trial-welcome-url`,children:`Website URL`}),(0,U.jsx)(Js,{id:`trial-welcome-url`,type:`url`,placeholder:`https://www.forgeathletics.com`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),c())},disabled:o,autoFocus:!0}),(0,U.jsx)(Ys,{type:`button`,disabled:o,children:`Add content manually`})]})]})}),l?(0,U.jsxs)(nc,{children:[(0,U.jsx)(Zs,{type:`button`,onClick:t,children:`No, skip retail setup`}),(0,U.jsx)(Qs,{type:`button`,onClick:()=>a(`loading`),children:`Yes, that’s correct`})]}):(0,U.jsxs)(Xs,{children:[(0,U.jsx)(Zs,{type:`button`,onClick:t,disabled:o,children:`Skip`}),(0,U.jsx)(Qs,{type:`button`,onClick:c,$loading:o,disabled:o,"aria-label":o?`Looking up your website`:`Next`,children:o?(0,U.jsx)(Cc,{}):`Next`})]})]}),(0,U.jsx)(rc,{children:(0,U.jsx)(ic,{children:(0,U.jsx)(oc,{src:ye,alt:`Two people smiling while looking at a phone together`})})})]})}),document.body)}var Tc={...f,borderRadii:{...f.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Ec(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Dc=i`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,Oc=p.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
`,kc=p.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,Ac=p.div`
  display: flex;
`,jc=p.main`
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
`;function Mc(){let[e,t]=(0,N.useState)(0),[n,r]=(0,N.useState)(`admin-center`),[i,a]=(0,N.useState)(!1),[o,s]=be(`launchpad`),[c,l]=(0,N.useState)(0),[u,d]=(0,N.useState)(!1),[f,p]=(0,N.useState)(0),[m,h]=(0,N.useState)(null),[_,v]=(0,N.useState)(!0),[y,b]=(0,N.useState)(!1),x=(0,N.useRef)(null),S=(0,N.useRef)(null),C=e=>{r(e),t(0),a(!1)},w=()=>{d(!1),s(`launchpad`),l(e=>e+1)},T=()=>{s(`launchpad`),d(!0)},te=()=>{d(!1)},E=()=>{p(e=>e+1),v(!1),b(!0)};(0,N.useLayoutEffect)(()=>{if(!y)return;b(!1);let e=x.current,t=S.current;if(!e||!t||Ec()){d(!1),v(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();h({source:n,target:r}),d(!1)},[y]);let D=(0,N.useCallback)(()=>{h(null),v(!0)},[]);return(0,U.jsxs)(g,{theme:Tc,children:[(0,U.jsx)(Dc,{}),(0,U.jsxs)(Oc,{children:[(0,U.jsx)(ae,{currentProduct:n,onProductChange:C}),(0,U.jsxs)(kc,{children:[(0,U.jsxs)(Ac,{children:[(0,U.jsx)(le,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,U.jsx)(k,{}),n===`ai-agents`&&i&&(0,U.jsx)(ee,{})]}),(0,U.jsx)(jc,{children:(()=>{switch(o){case`welcome`:return(0,U.jsx)(wc,{onComplete:T,onSkip:w},c);case`post-trial`:return(0,U.jsx)(Fs,{},c);default:return(0,U.jsx)(ns,{dropInKey:f,topSectionReady:_,firstSlotRef:S,welcomeActive:u},c)}})()})]}),u&&(0,U.jsx)(he,{onClose:te,onComplete:E,cardRef:x,doneCard:ts,doneWidth:732}),m&&(0,U.jsx)(fe,{source:m.source,target:m.target,onDone:D,children:(0,U.jsx)(ts,{})})]})]})}export{Tr as n,Mc as t};