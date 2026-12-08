import{a as e,c as t,d as n,i as r,l as i,n as a,o,r as s,t as c}from"./jsx-runtime-DnFORT_7.js";import{f as l,g as u,h as d,m as f,n as p,p as m}from"./StyledBaseIcon-q87OpsiM.js";import{t as h}from"./ThemeProvider-80aQt4-E.js";import{t as g}from"./getLineHeight-Kvc0vuDK.js";import{a as _,c as v,i as y,n as b,o as x,r as S,s as C,t as w}from"./check-circle-fill-DTZl2hL9.js";import{$ as T,B as E,C as D,I as O,Q as k,R as A,S as j,b as M,c as N,d as ee,et as P,f as te,g as ne,h as re,l as ie,o as ae,r as oe,s as se,t as ce,tt as le,u as ue,v as de,x as fe,y as pe}from"./LaunchpadMainContent-Dbx1w1Ye.js";import{a as me,i as he,n as ge,r as F}from"./index.esm-DbffOhsa.js";import{t as _e}from"./check-double-stroke-YIYWurAL.js";import{t as ve}from"./trial-welcome-hero-BCnuSsLZ.js";import{o as ye}from"./prototypeCatalog-BOLbTsZ_.js";import{i as be,n as xe,r as Se,t as Ce}from"./user-group-fill-627M-87q.js";import{n as we,r as Te,t as Ee}from"./v2-launchpad-illustration-CRqmBreZ.js";import{t as De}from"./v5-idle-visual-DkYGowGR.js";import{t as Oe}from"./v5-copilot-visual-hQyFJQPD.js";import{n as ke,t as Ae}from"./v6-ai-glow-open-BvWGDslq.js";import{t as je}from"./check-sm-stroke-Dyctv2ix.js";import{t as Me}from"./grid-2x2-fill-Cp0Yqh-P.js";var Ne={top:`bottom`,"top-start":`bottom-left`,"top-end":`bottom-right`,right:`left`,"right-start":`left-top`,"right-end":`left-bottom`,bottom:`top`,"bottom-start":`top-left`,"bottom-end":`top-right`,left:`right`,"left-start":`right-top`,"left-end":`right-bottom`},Pe={"bottom-left":`bottom-right`,"bottom-right":`bottom-left`,"top-left":`top-right`,"top-right":`top-left`},Fe=(e,t)=>{let n=Ne[t];return e.rtl&&(n=Pe[n]||n),n},Ie={end:`right`,"end-top":`right-start`,"end-bottom":`right-end`,start:`left`,"start-top":`left-start`,"start-bottom":`left-end`},Le={left:`right`,"left-start":`right-start`,"left-end":`right-end`,right:`left`,"right-start":`left-start`,"right-end":`left-end`},Re=(e,t)=>{let n=Ie[e]||e;return t.rtl&&(n=Le[n]||n),n},ze={top:[`top-start`,`top`,`top-end`],right:[`right-start`,`right`,`right-end`],bottom:[`bottom-start`,`bottom`,`bottom-end`],left:[`left-start`,`left`,`left-end`]},Be={top:`bottom`,right:`left`,bottom:`top`,left:`right`},Ve=(e,t,n)=>{if(Array.isArray(n)&&n.length>0)return n.map(e=>Re(e,t));let r=e.split(`-`)[0],i=[...ze[r]],a=ze[Be[r]];return i.splice(i.indexOf(e),1),[...i,...a]},He=(e,t,n)=>{let r=Re(t,e);return[r,Ve(r,e,n)]},Ue=(e,t)=>{let n=e.split(`-`)[0];return r([`&`,`::before,&`,`::after{animation:0.3s ease-in-out `,`;}`],t,t,a([`0%,66%{`,`:2px;border:transparent;}`],n))},We=(e,t,n,i)=>{let a=t/-2,o=Math.round((a+n+.3)*100)/100,s=`${a}px`,c=`${o}px`,l=`${t+i}px`,u=i===0?`50%`:`calc(50% + ${i}px)`,d,f;return e.startsWith(`top`)?(f=`rotate(-135deg)`,d=r([`top:`,`;right:`,`;left:`,`;margin-left:`,`;`],c,e===`top-right`&&l,e===`top`?u:e===`top-left`&&l,e===`top`&&s)):e.startsWith(`right`)?(f=`rotate(-45deg)`,d=r([`top:`,`;right:`,`;bottom:`,`;margin-top:`,`;`],e===`right`?u:e===`right-top`&&l,c,e===`right-bottom`&&l,e===`right`&&s)):e.startsWith(`bottom`)?(f=`rotate(45deg)`,d=r([`right:`,`;bottom:`,`;left:`,`;margin-left:`,`;`],e===`bottom-right`&&l,c,e===`bottom`?u:e===`bottom-left`&&l,e===`bottom`&&s)):e.startsWith(`left`)&&(f=`rotate(135deg)`,d=r([`top:`,`;bottom:`,`;left:`,`;margin-top:`,`;`],e===`left`?u:e===`left-top`&&l,l,c,e===`left`&&s)),r([`&::before,&::after{transform:`,`;`,`;}`],f,d)};function Ge(e,t={}){let n=l(t.inset||`0`),i=l(t.size||`6`),a=l(t.shift||`0`),o=i*2/Math.sqrt(2)+2,s=Math.round(o*100)/100,c=`${s}px`;return r([`position:relative;&::before,&::after{position:absolute;border-width:inherit;border-style:inherit;background-color:inherit;width:`,`;height:`,`;content:'';box-sizing:inherit;}&::before{border-color:inherit;clip-path:polygon(100% `,`px,`,`px 100%,100% 100%);}&::after{border-color:transparent;background-clip:content-box;clip-path:polygon(100% `,`px,`,`px 100%,100% 100%);}`,`;`,`;`],c,c,2,2,0,0,We(e,s,n,a),t.animationModifier&&Ue(e,t.animationModifier))}var Ke=[`top`,`top-start`,`top-end`,`bottom`,`bottom-start`,`bottom-end`,`end`,`end-top`,`end-bottom`,`start`,`start-top`,`start-bottom`],I=n(i(),1),qe=n(t(),1),L=n(u());function Je(e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}var Ye=[`top`,`right`,`bottom`,`left`],Xe=[`start`,`end`],Ze=Ye.reduce((e,t)=>e.concat(t,t+`-`+Xe[0],t+`-`+Xe[1]),[]),Qe=Math.min,$e=Math.max,et=Math.round,tt=Math.floor,R=e=>({x:e,y:e}),nt={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function rt(e,t){return typeof e==`function`?e(t):e}function it(e){return e.split(`-`)[0]}function at(e){return e.split(`-`)[1]}function ot(e){return e===`x`?`y`:`x`}function st(e){return e===`y`?`height`:`width`}function ct(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function lt(e){return ot(ct(e))}function ut(e,t,n){n===void 0&&(n=!1);let r=at(e),i=lt(e),a=st(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=yt(o)),[o,yt(o)]}function dt(e){let t=yt(e);return[ft(e),t,ft(t)]}function ft(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}var pt=[`left`,`right`],mt=[`right`,`left`],ht=[`top`,`bottom`],gt=[`bottom`,`top`];function _t(e,t,n){switch(e){case`top`:case`bottom`:return n?t?mt:pt:t?pt:mt;case`left`:case`right`:return t?ht:gt;default:return[]}}function vt(e,t,n,r){let i=at(e),a=_t(it(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(ft)))),a}function yt(e){let t=it(e);return nt[t]+e.slice(t.length)}function bt(e){return{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}function xt(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:bt(e)}function St(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function Ct(e,t,n){let{reference:r,floating:i}=e,a=ct(t),o=lt(t),s=st(o),c=it(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}let m=at(t);return m&&(p[o]+=f*(m===`end`?1:-1)*(n&&l?-1:1)),p}async function wt(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=rt(t,e),p=xt(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=St(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=St(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var Tt=50,Et=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:wt},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=Ct(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<Tt&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=Ct(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}};function Dt(e,t,n){return(e?[...n.filter(t=>at(t)===e),...n.filter(t=>at(t)!==e)]:n.filter(e=>it(e)===e)).filter(n=>!e||at(n)===e||(t?ft(n)!==n:!1))}var Ot=function(e){return e===void 0&&(e={}),{name:`autoPlacement`,options:e,async fn(t){let{rects:n,middlewareData:r,placement:i,platform:a,elements:o}=t,{crossAxis:s=!1,alignment:c,allowedPlacements:l=Ze,autoAlignment:u=!0,...d}=rt(e,t),f=c!==void 0||l===Ze?Dt(c||null,u,l):l,p=r.autoPlacement?.index||0,m=f[p];if(m==null)return{};if(i!==m)return{reset:{placement:f[0]}};let h=await a.detectOverflow(t,d),g=ut(m,n,await(a.isRTL==null?void 0:a.isRTL(o.floating))),_=[h[it(m)],h[g[0]],h[g[1]]],v=[...r.autoPlacement?.overflows||[],{placement:m,overflows:_}],y=f[p+1];if(y)return{data:{index:p+1,overflows:v},reset:{placement:y}};let b=v.map(e=>{let t=at(e.placement);return[e.placement,t&&s?e.overflows.slice(0,2).reduce((e,t)=>e+t,0):e.overflows[0],e.overflows]}).sort((e,t)=>e[1]-t[1]),x=b.filter(e=>e[2].slice(0,at(e[0])?2:3).every(e=>e<=0))[0]?.[0]||b[0][0];return x===i?{}:{data:{index:p+1,overflows:v},reset:{placement:x}}}}},kt=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=rt(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=it(r),_=ct(o),v=it(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[yt(o)]:dt(o)),x=p!==`none`;!d&&x&&b.push(...vt(o,m,p,y));let S=[o,...b],C=await s.detectOverflow(t,h),w=[],T=i.flip?.overflows||[];if(l&&w.push(C[g]),u){let e=ut(r,a,y);w.push(C[e[0]],C[e[1]])}if(T=[...T,{placement:r,overflows:w}],!w.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=S[e];if(t&&(!(u===`alignment`&&_!==ct(t))||T.every(e=>ct(e.placement)!==_||e.overflows[0]>0)))return{data:{index:e,overflows:T},reset:{placement:t}};let n=T.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=T.filter(e=>{if(x){let t=ct(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o;break}if(r!==n)return{reset:{placement:n}}}return{}}}};function At(){return typeof window<`u`}function jt(e){return Mt(e)?(e.nodeName||``).toLowerCase():`#document`}function z(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function B(e){return((Mt(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function Mt(e){return At()?e instanceof Node||e instanceof z(e).Node:!1}function V(e){return At()?e instanceof Element||e instanceof z(e).Element:!1}function Nt(e){return At()?e instanceof HTMLElement||e instanceof z(e).HTMLElement:!1}function Pt(e){return!At()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof z(e).ShadowRoot}function Ft(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=H(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function It(e){return/^(table|td|th)$/.test(jt(e))}function Lt(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}var Rt=/transform|translate|scale|rotate|perspective|filter/,zt=/paint|layout|strict|content/,Bt=e=>!!e&&e!==`none`,Vt;function Ht(e){let t=V(e)?H(e):e;return Bt(t.transform)||Bt(t.translate)||Bt(t.scale)||Bt(t.rotate)||Bt(t.perspective)||!Wt()&&(Bt(t.backdropFilter)||Bt(t.filter))||Rt.test(t.willChange||``)||zt.test(t.contain||``)}function Ut(e){let t=qt(e);for(;Nt(t)&&!Gt(t);){if(Ht(t))return t;if(Lt(t))return null;t=qt(t)}return null}function Wt(){return Vt??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`),Vt}function Gt(e){return/^(html|body|#document)$/.test(jt(e))}function H(e){return z(e).getComputedStyle(e)}function Kt(e){return V(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function qt(e){if(jt(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||Pt(e)&&e.host||B(e);return Pt(t)?t.host:t}function Jt(e){let t=qt(e);return Gt(t)?(e.ownerDocument||e).body:Nt(t)&&Ft(t)?t:Jt(t)}function Yt(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=Jt(e),i=r===e.ownerDocument?.body,a=z(r);if(i){let e=Xt(a);return t.concat(a,a.visualViewport||[],Ft(r)?r:[],e&&n?Yt(e):[])}else return t.concat(r,Yt(r,[],n))}function Xt(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Zt(e){let t=H(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=Nt(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=et(n)!==a||et(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function Qt(e){return V(e)?e:e.contextElement}function $t(e){let t=Qt(e);if(!Nt(t))return R(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=Zt(t),o=(a?et(n.width):n.width)/r,s=(a?et(n.height):n.height)/i;return(!o||!Number.isFinite(o))&&(o=1),(!s||!Number.isFinite(s))&&(s=1),{x:o,y:s}}var en=R(0);function tn(e){let t=z(e);return!Wt()||!t.visualViewport?en:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function nn(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===z(e)}function rn(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=Qt(e),o=R(1);t&&(r?V(r)&&(o=$t(r)):o=$t(e));let s=nn(a,n,r)?tn(a):R(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a&&r){let e=z(a),t=V(r)?z(r):r,n=e,i=Xt(n);for(;i&&t!==n;){let e=$t(i),t=i.getBoundingClientRect(),r=H(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=z(i),i=Xt(n)}}return St({width:u,height:d,x:c,y:l})}function an(e,t){let n=Kt(e).scrollLeft;return t?t.left+n:rn(B(e)).left+n}function on(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-an(e,n),y:n.top+t.scrollTop}}function sn(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=B(r),s=t?Lt(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=R(1),u=R(0),d=Nt(r);if((d||!a)&&((jt(r)!==`body`||Ft(o))&&(c=Kt(r)),d)){let e=rn(r);l=$t(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?on(o,c):R(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}}function cn(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function ln(e){let t=Kt(e),n=e.ownerDocument.body,r=$e(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=$e(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+an(e),o=-t.scrollTop;return H(n).direction===`rtl`&&(a+=$e(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}var un=25;function dn(e,t,n){n===void 0&&(n=`viewport`);let r=n===`layoutViewport`,i=z(e),a=B(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,l=0,u=0;if(o){let e=!Wt()||t===`fixed`;r?e||(l=-o.offsetLeft,u=-o.offsetTop):(s=o.width,c=o.height,e&&(l=o.offsetLeft,u=o.offsetTop))}if(an(a)<=0){let e=a.ownerDocument,t=e.body,n=getComputedStyle(t),r=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,i=Math.abs(a.clientWidth-t.clientWidth-r),o=getComputedStyle(a).scrollbarGutter===`stable both-edges`?i/2:i;o<=un&&(s-=o)}return{width:s,height:c,x:l,y:u}}function fn(e,t){let n=rn(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=$t(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function pn(e,t,n){let r;if(t===`viewport`||t===`layoutViewport`)r=dn(e,n,t);else if(t===`document`)r=ln(B(e));else if(V(t))r=fn(t,n);else{let n=tn(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return St(r)}function mn(e,t){let n=t.get(e);if(n)return n;let r=Yt(e,[],!1).filter(e=>V(e)&&jt(e)!==`body`),i=null,a=H(e).position===`fixed`,o=a?qt(e):e;for(;V(o)&&!Gt(o);){let e=H(o),t=Ht(o),n=i?i.position:a?`fixed`:``;!t&&(n===`fixed`||n===`absolute`&&e.position===`static`)?r=r.filter(e=>e!==o):i=e,o=qt(o)}return t.set(e,r),r}function hn(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?Lt(t)?[]:mn(t,this._c):[].concat(n),r],o=pn(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=pn(t,a[e],i);s=$e(n.top,s),c=Qe(n.right,c),l=Qe(n.bottom,l),u=$e(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}}function gn(e){let{width:t,height:n}=Zt(e);return{width:t,height:n}}function _n(e,t,n){let r=Nt(t),i=B(t),a=n===`fixed`,o=rn(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=R(0);if((r||!a)&&((jt(t)!==`body`||Ft(i))&&(s=Kt(t)),r)){let e=rn(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}!r&&i&&(c.x=an(i));let l=i&&!r&&!a?on(i,s):R(0);return{x:o.left+s.scrollLeft-c.x-l.x,y:o.top+s.scrollTop-c.y-l.y,width:o.width,height:o.height}}function vn(e){return H(e).position===`static`}function yn(e,t){if(!Nt(e)||H(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return B(e)===n&&(n=n.ownerDocument.body),n}function bn(e,t){let n=z(e);if(Lt(e))return n;if(!Nt(e)){let t=qt(e);for(;t&&!Gt(t);){if(V(t)&&!vn(t))return t;t=qt(t)}return n}let r=yn(e,t);for(;r&&It(r)&&vn(r);)r=yn(r,t);return r&&Gt(r)&&vn(r)&&!Ht(r)?n:r||Ut(e)||n}var xn=async function(e){let t=this.getOffsetParent||bn,n=this.getDimensions,r=await n(e.floating);return{reference:_n(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function Sn(e){return H(e).direction===`rtl`}var Cn={convertOffsetParentRelativeRectToViewportRelativeRect:sn,getDocumentElement:B,getClippingRect:hn,getOffsetParent:bn,getElementRects:xn,getClientRects:cn,getDimensions:gn,getScale:$t,isElement:V,isRTL:Sn};function wn(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Tn(e,t,n){let r=null,i,a=B(e);function o(){var e;clearTimeout(i),(e=r)==null||e.disconnect(),r=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(n||t(),!f||!p)return;let m=tt(d),h=tt(a.clientWidth-(u+f)),g=tt(a.clientHeight-(d+p)),_=tt(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:$e(0,Qe(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(!wn(l,e.getBoundingClientRect()))return s();if(n!==c){if(!y)return s();n?s(!1,n):i=setTimeout(()=>{s(!1,1e-7)},1e3)}y=!1}try{r=new IntersectionObserver(b,{...v,root:a.ownerDocument})}catch{r=new IntersectionObserver(b,v)}r.observe(e)}let c=z(e),l=()=>s(n);return c.addEventListener(`resize`,l),s(!0),()=>{c.removeEventListener(`resize`,l),o()}}function En(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=Qt(e),u=i||a?[...l?Yt(l):[],...t?Yt(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n),a&&e.addEventListener(`resize`,n)});let d=l&&s?Tn(l,n,a):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?rn(e):null;c&&g();function g(){let t=rn(e);h&&!wn(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}var Dn=Ot,On=kt,kn=(e,t,n)=>{let r=new Map,i=n??{},a={...Cn,...i.platform,_c:r};return Et(e,t,{...i,platform:a})},An=typeof document<`u`?I.useLayoutEffect:function(){};function jn(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e==`function`&&e.toString()===t.toString())return!0;let n,r,i;if(e&&t&&typeof e==`object`){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(r=n;r--!==0;)if(!jn(e[r],t[r]))return!1;return!0}if(i=Object.keys(e),n=i.length,n!==Object.keys(t).length)return!1;for(r=n;r--!==0;)if(!{}.hasOwnProperty.call(t,i[r]))return!1;for(r=n;r--!==0;){let n=i[r];if(!(n===`_owner`&&e.$$typeof)&&!jn(e[n],t[n]))return!1}return!0}return e!==e&&t!==t}function Mn(e){return typeof window>`u`?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function Nn(e,t){let n=Mn(e);return Math.round(t*n)/n}function Pn(e){let t=I.useRef(e);return An(()=>{t.current=e}),t}function Fn(e){e===void 0&&(e={});let{placement:t=`bottom`,strategy:n=`absolute`,middleware:r=[],platform:i,elements:{reference:a,floating:o}={},transform:s=!0,whileElementsMounted:c,open:l}=e,[u,d]=I.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[f,p]=I.useState(r);jn(f,r)||p(r);let[m,h]=I.useState(null),[g,_]=I.useState(null),v=I.useCallback(e=>{e!==S.current&&(S.current=e,h(e))},[]),y=I.useCallback(e=>{e!==C.current&&(C.current=e,_(e))},[]),b=a||m,x=o||g,S=I.useRef(null),C=I.useRef(null),w=I.useRef(u),T=c!=null,E=Pn(c),D=Pn(i),O=Pn(l),k=I.useCallback(()=>{if(!S.current||!C.current)return;let e={placement:t,strategy:n,middleware:f};D.current&&(e.platform=D.current),kn(S.current,C.current,e).then(e=>{let t={...e,isPositioned:O.current!==!1};A.current&&!jn(w.current,t)&&(w.current=t,qe.flushSync(()=>{d(t)}))})},[f,t,n,D,O]);An(()=>{l===!1&&w.current.isPositioned&&(w.current.isPositioned=!1,d(e=>({...e,isPositioned:!1})))},[l]);let A=I.useRef(!1);An(()=>(A.current=!0,()=>{A.current=!1}),[]),An(()=>{if(b&&(S.current=b),x&&(C.current=x),b&&x){if(E.current)return E.current(b,x,k);k()}},[b,x,k,E,T]);let j=I.useMemo(()=>({reference:S,floating:C,setReference:v,setFloating:y}),[v,y]),M=I.useMemo(()=>({reference:b,floating:x}),[b,x]),N=I.useMemo(()=>{let e={position:n,left:0,top:0};if(!M.floating)return e;let t=Nn(M.floating,u.x),r=Nn(M.floating,u.y);return s?{...e,transform:`translate(`+t+`px, `+r+`px)`,...Mn(M.floating)>=1.5&&{willChange:`transform`}}:{position:n,left:t,top:r}},[n,s,M.floating,u.x,u.y]);return I.useMemo(()=>({...u,update:k,refs:j,elements:M,floatingStyles:N}),[u,k,j,M,N])}var In=(e,t)=>{let n=On(e);return{name:n.name,fn:n.fn,options:[e,t]}},Ln=(e,t)=>{let n=Dn(e);return{name:n.name,fn:n.fn,options:[e,t]}},Rn=e.p.attrs({"data-garden-id":`tooltip.paragraph`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledParagraph`,componentId:`sc-wuqkfc-0`})([`margin:0;`,`;`],m),zn=e.strong.attrs({"data-garden-id":`tooltip.title`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledTitle`,componentId:`sc-vnjcvz-0`})([`display:none;margin:0;font-weight:`,`;`,`;`],e=>e.theme.fontWeights.semibold,m),Bn=e.div.attrs({"data-garden-id":`tooltip.tooltip`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledTooltip`,componentId:`sc-gzzjq4-0`})([`display:inline-block;border:`,`;box-sizing:border-box;direction:`,`;text-align:`,`;font-weight:`,`;`,`;&[aria-hidden='true']{display:none;}`,`;`,`;`],e=>e.theme.borders.sm,e=>e.theme.rtl&&`rtl`,e=>e.theme.rtl?`right`:`left`,e=>e.theme.fontWeights.regular,({theme:e,$hasArrow:t,$placement:n,$size:i})=>{let a=`${e.space.base*1.5}px`,o=e.borderRadii.sm,s=`0 1em`,c,l,u=`nowrap`,d=g(e.space.base*5,e.fontSizes.sm),f=e.fontSizes.sm,p,m,h;i!==`small`&&(o=e.borderRadii.md,l=`break-word`,u=`normal`,h=`break-word`),i===`extra-large`?(s=`${e.space.base*10}px`,c=`460px`,d=g(e.space.base*5,e.fontSizes.md),m=`${e.space.base*2.5}px`):i===`large`?(s=`${e.space.base*5}px`,c=`270px`,d=g(e.space.base*5,e.fontSizes.md),m=`${e.space.base*2}px`):i===`medium`&&(s=`1em`,c=`140px`,d=g(e.space.base*4,e.fontSizes.sm)),(i===`extra-large`||i===`large`)&&(f=e.fontSizes.md,p=`block`);let _,v;return t&&(i===`small`?(_=a,v=[`left-start`,`left-end`,`right-start`,`right-end`].includes(n)?`-${e.borderRadii.md}px`:`0`):i===`medium`?_=a:i===`large`?(a=`${e.space.base*2}px`,_=a):i===`extra-large`&&(a=`${e.space.base*3}px`,_=`${e.space.base*2.5}px`)),r([`margin:`,`;border-radius:`,`;padding:`,`;max-width:`,`;line-height:`,`;word-wrap:`,`;white-space:`,`;font-size:`,`;overflow-wrap:`,`;`,`;`,`{margin-top:`,`;}`,`{display:`,`;}`],a,o,s,c,d,h,u,f,l,t&&Ge(Fe(e,n),{size:_,shift:v}),Rn,m,zn,p)},({theme:e,$type:t})=>{let n,i,a,o,s;return t===`light`?(a=p({theme:e,variable:`background.raised`}),n=p({theme:e,variable:`border.default`}),i=e.shadows.lg(`${e.space.base*(e.colors.base===`dark`?4:5)}px`,`${e.space.base*(e.colors.base===`dark`?6:7)}px`,p({variable:`shadow.medium`,theme:e})),o=p({theme:e,variable:`foreground.subtle`}),s=p({theme:e,variable:`foreground.default`})):(a=p({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:700}}),n=a,i=e.shadows.lg(`${e.space.base}px`,`${e.space.base*2}px`,p({variable:`shadow.small`,theme:e})),o=p({theme:e,hue:`white`})),r([`border-color:`,`;box-shadow:`,`;background-color:`,`;color:`,`;`,`{color:`,`;}`],n,i,a,o,zn,s)},m),Vn=e.div.withConfig({displayName:`StyledTooltipWrapper`,componentId:`sc-1b7q9q6-0`})([`position:absolute;top:0;left:0;transition:opacity 10ms;opacity:1;z-index:`,`;&[aria-hidden='true']{visibility:hidden;opacity:0;}`],e=>e.$zIndex),Hn=(0,I.forwardRef)((e,t)=>I.createElement(Rn,Object.assign({ref:t},e)));Hn.displayName=`Tooltip.Paragraph`;var Un=(0,I.forwardRef)((e,t)=>I.createElement(zn,Object.assign({ref:t},e)));Un.displayName=`Tooltip.Title`;var Wn=({delayMilliseconds:e=500,id:t,isLabel:n,isVisible:r,triggerRef:i})=>{let a=me(t),[o,s]=(0,I.useState)(r),c=(0,I.useRef)(!1),l=(0,I.useRef)(),u=(0,I.useRef)(),d=(0,I.useRef)(!1),f=(0,I.useCallback)((t=e)=>{if(d.current)return;clearTimeout(u.current);let n=setTimeout(()=>{c.current&&!d.current&&s(!0)},t);l.current=Number(n)},[e]),p=(0,I.useCallback)((t=e)=>{clearTimeout(l.current);let n=setTimeout(()=>{c.current&&s(!1)},t);u.current=Number(n)},[e]);(0,I.useEffect)(()=>(c.current=!0,()=>{c.current=!1}),[]),(0,I.useEffect)(()=>()=>{clearTimeout(l.current),clearTimeout(u.current)},[u,l]),(0,I.useEffect)(()=>{let e=i?.current?.getAttribute(`aria-haspopup`)===`true`?i.current:null,t=()=>{let t=e?.getAttribute(`aria-expanded`)===`true`;e&&t&&s(!1),d.current=t},n=new MutationObserver(t);return e&&n.observe(e,{attributes:!0,attributeFilter:[`aria-expanded`]}),t(),()=>n.disconnect()},[i]);let m=(0,I.useCallback)(({tabIndex:e=0,onMouseEnter:t,onMouseLeave:r,onFocus:s,onBlur:c,onKeyDown:l,...u}={})=>({tabIndex:e,onMouseEnter:F(t,()=>f()),onMouseLeave:F(r,()=>p()),onFocus:F(s,e=>{e.currentTarget.matches(`:focus-visible`)&&f()}),onBlur:F(c,()=>p(0)),onKeyDown:F(l,e=>{e.key===ge.ESCAPE&&o&&p(0)}),[n?`aria-labelledby`:`aria-describedby`]:a,"data-garden-container-id":`containers.tooltip`,"data-garden-container-version":`2.2.2`,ref:i,...u}),[a,n,p,f,i,o]),h=(0,I.useCallback)(({role:e=`tooltip`,onMouseEnter:t,onMouseLeave:n,...r}={})=>({role:e,onMouseEnter:F(t,()=>f()),onMouseLeave:F(n,()=>p()),"aria-hidden":!o,id:a,...r}),[a,p,f,o]);return(0,I.useMemo)(()=>({isVisible:o,getTooltipProps:h,getTriggerProps:m,openTooltip:f,closeTooltip:p}),[p,h,m,f,o])},Gn=e=>{let{children:t,render:n=t,...r}=e;return I.createElement(I.Fragment,null,n(Wn(r)))};Gn.defaultProps={delayMilliseconds:500},Gn.propTypes={children:L.default.func,render:L.default.func,delayMilliseconds:L.default.number,id:L.default.string,isLabel:L.default.bool,isVisible:L.default.bool,triggerRef:L.default.any.isRequired};var Kn=[`auto`,...Ke],qn=[`small`,`medium`,`large`,`extra-large`],Jn=[`light`,`dark`],Yn=(e,t)=>{let n=e;return n===void 0&&(n=t===`dark`?`small`:`large`),n},Xn=({id:e,delayMS:t=500,isLabel:n,isInitialVisible:r,content:i,refKey:a=`ref`,placement:s=`top`,fallbackPlacements:c,children:l,hasArrow:u=!0,size:d,type:p=`dark`,appendToNode:m,zIndex:h,isVisible:g,onFocus:_,onBlur:v,...y})=>{let b=(0,I.useContext)(o)||f,x=(0,I.useRef)(null),S=(0,I.useRef)(null),{isVisible:C,getTooltipProps:w,getTriggerProps:T,openTooltip:E,closeTooltip:D}=Wn({id:e,delayMilliseconds:t,isVisible:r,isLabel:n,triggerRef:x}),O=he(g,C),[k,A]=He(b,s===`auto`?`top`:s,c),{refs:j,placement:M,update:N,floatingStyles:{transform:ee}}=Fn({platform:{...Cn,isRTL:()=>b.rtl},elements:{reference:x?.current,floating:S?.current},placement:k,middleware:s===`auto`?[Ln()]:[In({fallbackPlacements:A})]});(0,I.useEffect)(()=>{let e;return O&&j.reference.current&&j.floating.current&&(e=En(j.reference.current,j.floating.current,N,{elementResize:typeof ResizeObserver==`function`})),()=>e&&e()},[O,j.reference,j.floating,N]);let P=I.Children.only(l),te=I.createElement(Vn,{ref:S,style:{transform:ee},$zIndex:h,"aria-hidden":!O},I.createElement(Bn,Object.assign({$hasArrow:u,$placement:M,$size:Yn(d,p),$type:p},w({"aria-hidden":!O,onBlur:F(v,()=>D(0)),onFocus:F(_,E),...y})),i));return I.createElement(I.Fragment,null,(0,I.cloneElement)(P,T({...P.props,[a]:Je([x,P.ref?P.ref:null])})),m?(0,qe.createPortal)(te,m):te)};Xn.displayName=`Tooltip`,Xn.propTypes={appendToNode:L.default.any,hasArrow:L.default.bool,delayMS:L.default.number,id:L.default.string,content:L.default.node.isRequired,placement:L.default.oneOf(Kn),fallbackPlacements:L.default.arrayOf(L.default.oneOf(Kn.filter(e=>e!==`auto`))),size:L.default.oneOf(qn),type:L.default.oneOf(Jn),zIndex:L.default.oneOfType([L.default.number,L.default.string]),isInitialVisible:L.default.bool,isLabel:L.default.bool,refKey:L.default.string};var Zn=Xn;Zn.Paragraph=Hn,Zn.Title=Un;var U=c(),Qn=(0,I.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M6.5 2.5V1c0-.3.2-.5.5-.5h2c.3 0 .5.2.5.5v1.5M3 2.5h10m-6.5 11v-8m3 8v-8m-6-1V15c0 .3.2.5.5.5h8c.3 0 .5-.2.5-.5V4.5`})]})),$n=(0,I.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`currentColor`,d:`M5.5 13a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm8 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-8 .9a.6.6 0 100 1.2.6.6 0 000-1.2zm8 0a.6.6 0 100 1.2.6.6 0 000-1.2zM15 2a1 1 0 01.965 1.262l-.037.11-2 5a1 1 0 01-.807.62L13 9H6c-.053 0-.105-.004-.156-.012L5.04 11h9.46a.5.5 0 01.09.992L14.5 12H5.039a1 1 0 01-.969-1.25l.04-.121.853-2.135L2.152.999.5 1A.5.5 0 01.008.59L0 .5A.5.5 0 01.41.008L.5 0h2a.5.5 0 01.43.245l.038.08L3.597 2H15zm0 1H4l2 5h7l2-5z`})]})),er=d,W={titleFg:`#2f3941`,emphasis:`#2f3130`,primary:`#406cc4`,cardBorder:`#d8dcde`,buttonBorder:`#999b97`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},tr={title:`See it handle a return`,subtitle:`Try asking it about a return, a refund, or an exchange.`,questions:[`Where is my refund?`,`Why is my refund smaller than my order total?`]},nr=a`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,rr=a`
  from { opacity: 0; transform: translateY(10px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,ir=a`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`,ar=e.div`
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
  animation: ${nr} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,or=e.button`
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
  color: ${er.grey[600]};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,sr=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${W.blueBg};
  border-bottom: 1px solid ${W.cardBorder};
`,cr=e.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${W.titleFg};
`,lr=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${W.titleFg};
`,ur=e.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  min-height: 380px;
  padding: 32px;
  overflow-y: auto;
`,dr=e.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${rr} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,fr=e.div`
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
    background: ${er.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,pr=e.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,mr=e.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${W.agentLabelFg};
`,hr=e.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${er.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${W.agentBubbleFg};
`,gr=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,_r=e.button`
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
  animation: ${ir} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>320+e*90}ms;

  &:hover {
    background: rgba(47, 49, 48, 0.05);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,vr=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,yr=e.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  padding: 12px 24px;
  border: 2px solid ${W.inputFocusBorder};
  border-radius: 30px;
  background: ${er.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${W.inputPlaceholderFg};
`,br=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 14px 20px;
  border: none;
  border-radius: 99px;
  background: ${W.emphasis};
  color: ${er.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
`,xr=e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${W.blueBg};
`,Sr=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,Cr=e.button`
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
`,wr=e.button`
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
`,Tr=e.button`
  height: 32px;
  padding: 0 12px;
  border: 1px solid ${W.buttonBorder};
  border-radius: 99px;
  background: ${er.white};
  color: ${W.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`;function Er({test:e=tr,onClose:t,onDoneForNow:n,onBackToWorkflow:r,onBuildNextWorkflow:i}){return(0,U.jsxs)(ar,{role:`dialog`,"aria-labelledby":`retail-test-agent-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,U.jsx)(or,{type:`button`,onClick:t,"aria-label":`Close`,children:(0,U.jsx)(b,{})}),(0,U.jsxs)(sr,{children:[(0,U.jsx)(cr,{id:`retail-test-agent-title`,children:e.title}),(0,U.jsx)(lr,{children:e.subtitle})]}),(0,U.jsxs)(ur,{children:[(0,U.jsxs)(dr,{children:[(0,U.jsx)(fr,{"aria-hidden":`true`}),(0,U.jsxs)(pr,{children:[(0,U.jsx)(mr,{children:`AI agent`}),(0,U.jsx)(hr,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,U.jsx)(gr,{children:e.questions.map((e,t)=>(0,U.jsx)(_r,{type:`button`,$index:t,children:e},e))}),(0,U.jsxs)(vr,{children:[(0,U.jsx)(yr,{children:`Ask AI agent a question`}),(0,U.jsx)(br,{type:`button`,children:`Send`})]})]}),(0,U.jsxs)(xr,{children:[(0,U.jsx)(Cr,{type:`button`,onClick:n||t,children:`I’m done for now`}),(0,U.jsxs)(Sr,{children:[(0,U.jsx)(wr,{type:`button`,onClick:r,children:`Back`}),(0,U.jsx)(Tr,{type:`button`,onClick:i,children:`Add more retail skills`})]})]})]})}var Dr=1;function Or(e){Dr=e}function kr(e){return Math.round(e*Dr)}var G=d,K={titleFg:`#2f3941`,bodyFg:`#68737d`,emphasis:`#2f3130`,primary:`#406cc4`,subtleBorder:`#eae9e8`,cardBorder:`#d8dcde`,headerBg:`#f7f7f7`,iconBg:`#e9ebed`,purpleBg:`#eee7f3`,tagBg:`#8d59b1`,success:`#4b7d04`,blueCard:`#edf7ff`,blueBorder:`#cce0f1`,dropBorder:`#8b8e89`,disabledFg:`#8b8e89`,disabledBg:`rgba(100, 104, 100, 0.08)`},Ar=[{id:`returns`,title:`Returns, refunds, and exchanges`,preview:[{heading:`Eligibility & calculation`,steps:[{text:`Check return eligibility using store policies and item status. Show the customer financial outcomes after returns or exchanges.`},{enhanced:!0,addon:`revenue`,text:`If the customer would rather cancel than return, check whether the order can still be canceled and offer that first.`}]},{heading:`Exchanges`,steps:[{text:`Identify replacement items, verify availability, and calculate price or shipping differences.`,documentEnhanced:!0},{enhanced:!0,addon:`revenue`,text:`Offer an exchange or store credit before issuing a refund to the original payment method.`}]},{heading:`Refunds`,steps:[{text:`Confirm the refund destination, like store credit or original payment. Share deadlines, labels, and drop-off steps.`}]},{heading:`Replacement & escalation`,steps:[{enhanced:!0,addon:`photo-analysis`,text:`For damaged item claims, ask the customer for a photo and verify the damage before approving a replacement.`},{text:`Ship free replacements when appropriate. Create replacement orders, confirm shipping addresses, or escalate.`},{enhanced:!0,addon:`recurring-issues`,text:`Log the issue against the product and flag it when the same complaint keeps coming up.`}]},{heading:`Refund status`,steps:[{text:`Check whether the return shipped or arrived and if the refund is on time. Share the refund date and escalate overdue refunds.`}]}]},{id:`orders`,title:`Shopping Assistant`,description:`Let your AI agent help shoppers find the right products and buy with confidence. Start with the standard process and build on it with your own policies.`,doc:`updated-policy.docx`,hideArchive:!0,hideRelatedWorkflows:!0,test:{title:`See it handle order changes`,subtitle:`Try asking it about changing or canceling an order.`,questions:[`Show me eco-friendly trail running shoes`,`Is this blender dishwasher safe?`,`What accessories work best with this camera?`]},preview:[{heading:`Proactive engagement`,body:`Monitor a shopper’s behavioral signals—such as extended dwell time, checkout hesitation, or zero search results—and initiate a contextual conversation before the buyer drops off.`},{heading:`Intent discovery`,body:`Understand what the customer is looking for`},{heading:`Product discovery`,body:`Products are surfaced based on the intent discovery step or based on the interest displayed by the customers in particular product pages.`},{heading:`Product comparison`,body:`This comparison is based on the information provided in the product description.`},{heading:`Product Q&A`,body:`Answer product specification questions.`},{heading:`Cart hesitation`,body:`Remove friction before checkout by answering questions regarding your products and policies, such as shipping, returns, cancellation, and payment.`},{heading:`Cross-sell`,body:`Only triggered after the customer has added products to cart. The products in the cart are used as context to surface complementary products for cross-selling opportunities.`}]},{id:`tracking`,title:`Order tracking and status`},{id:`fulfillment`,title:`Fulfillment and delivery issues`},{id:`billing`,title:`Billing and payments`},{id:`promos`,title:`Promotions and discounts`},{id:`technical`,title:`Software and technical support`},{id:`account`,title:`Account management`}],jr=`Let your AI agent check eligibility, process exchanges, and track refunds. Start with the standard process and build on it with your own policies.`,Mr=[{id:`revenue`,title:`Revenue protection`,description:`Add how it handles customers who want to cancel instead of return.`},{id:`photo-analysis`,title:`Damaged product photo analysis`,description:`Add photo verification for damaged item claims.`},{id:`recurring-issues`,title:`Recurring issues workflow`,description:`Add tracking for recurring complaints about the same product.`}],Nr=`Refunds_SOP.docx`,Pr=6e4,Fr=1e4,Ir=a`
  from { opacity: 0; }
  to { opacity: 1; }
`,Lr=a`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Rr=e.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  animation: ${Ir} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,zr=e.div`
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
  animation: ${Lr} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    height: auto;
    max-height: calc(100vh - 32px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Br=e.div`
  display: flex;
  flex: 1;
  min-height: 0;

  @media (max-width: 860px) {
    flex-direction: column;
    overflow-y: auto;
  }
`,Vr=e.div`
  display: flex;
  flex-direction: column;
  flex: 0 0 457px;
  min-width: 0;
  background: ${G.white};

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,Hr=e.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 40px 40px 24px;
`,Ur=e.p`
  margin: 0 0 12px;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${K.titleFg};
`,Wr=e.h2`
  margin: 0 0 12px;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${K.titleFg};
`,Gr=e.p`
  margin: 0 0 20px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,Kr=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,qr=e.button`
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
`,Jr=e.span`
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
`,Yr=e.span`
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
`,Xr=e.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,Zr=e.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${K.emphasis};
`,Qr=e.p`
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,$r=e.p`
  margin: -8px 0 16px;
  font-size: 12px;
  line-height: 16px;
  color: ${K.bodyFg};
`,ei=e.button`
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
`,ti=a`
  0%, 80%, 100% { opacity: 0.28; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`,ni=e.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  margin-bottom: 20px;
  pointer-events: none;
`,ri=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  flex-shrink: 0;
`,ii=e.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: ${K.emphasis};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${ti} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`,ai=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,oi=e.div`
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
`,si=e.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,ci=e.button`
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
`,li=e.div`
  position: relative;
  z-index: 1;
  pointer-events: auto;
`,ui=e.div`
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
`,di=e.span`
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
`,fi=e.span`
  display: block;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,pi=e.span`
  display: block;
  margin-top: 4px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,mi=e.div`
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
`,hi=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,gi=e.button`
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
`,_i=e.button`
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
`,vi=e.button`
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
`,yi=e.button`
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
`,bi=e.span`
  display: inline-flex;
`,xi=e.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  padding: 32px;
  background: ${K.purpleBg};
`,Si=e.button`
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
`,Ci=e.span`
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
`,wi=e.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  margin-top: 20px;
  background: ${G.white};
  border: 1px solid ${K.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,Ti=e.div`
  padding: 12px 24px;
  background: ${K.headerBg};
  border-bottom: 1px solid ${K.cardBorder};
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${K.titleFg};
`,Ei=e.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px 32px;
`,Di=e.div`
  & + & {
    margin-top: 28px;
  }
`,Oi=e.h3`
  margin: 0 0 4px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  color: #293239;
`,ki=e.p`
  margin: 0;
  color: #293239;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
`,Ai=e.ul`
  margin: 0;
  padding-left: 20px;
  color: #293239;
  font-size: 14px;
  line-height: 25px;
  letter-spacing: -0.154px;

  strong {
    font-weight: 700;
  }
`,ji=a`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
`,Mi=e.li`
  color: ${({$enhanced:e})=>e?K.success:`#293239`};

  ${({$enhanced:e})=>e&&r`
      animation: ${ji} 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,Ni=e.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: ${K.headerBg};
  border-top: 1px solid ${K.subtleBorder};
`,Pi=e.button`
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
`,Fi=e.span`
  color: #228f67;
`,Ii=e.button`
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
`,Li=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 24px;
  height: 16px;
`,Ri=e.span`
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: ${G.white};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${ti} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`;function zi({workflow:e,addons:t,docState:n,onPublish:r,isPublishing:i,isPublished:a}){let o=e.preview||[{heading:e.title,steps:[{text:`This retail workflow is ready to customize.`}]}];return(0,U.jsxs)(wi,{children:[(0,U.jsx)(Ti,{children:e.title}),(0,U.jsx)(Ei,{children:o.map(e=>{let r=e.steps?.filter(e=>!e.enhanced||t?.[e.addon]);return(0,U.jsxs)(Di,{children:[(0,U.jsx)(Oi,{children:e.heading}),e.body?(0,U.jsx)(ki,{children:e.body}):(0,U.jsx)(Ai,{children:r.map(t=>(0,U.jsxs)(Mi,{$enhanced:!!t.enhanced,children:[t.text,t.documentEnhanced&&n===`ready`?(0,U.jsxs)(Fi,{children:[` `,`{Added from uploaded document crawl.}`]}):null]},`${e.heading}-${e.steps.indexOf(t)}`))})]},e.heading)})}),(0,U.jsxs)(Ni,{children:[(0,U.jsx)(Pi,{type:`button`,style:e.hideArchive?{visibility:`hidden`}:void 0,children:`Archive`}),(0,U.jsx)(Ii,{type:`button`,onClick:r,disabled:i||a,$loading:i,$inactive:a,"aria-busy":i,"aria-label":i?`Saving`:a?`Saved`:`Save`,children:i?(0,U.jsxs)(Li,{"aria-hidden":`true`,children:[(0,U.jsx)(Ri,{}),(0,U.jsx)(Ri,{}),(0,U.jsx)(Ri,{})]}):`Save`})]})]})}function Bi({docName:e,docState:t,isDragOver:n,onPopulate:r,onClear:i,onDragOver:a,onDragLeave:o,onDrop:s}){return t===`processing`?(0,U.jsxs)(ni,{role:`status`,"aria-live":`polite`,children:[(0,U.jsxs)(ri,{"aria-hidden":`true`,children:[(0,U.jsx)(ii,{}),(0,U.jsx)(ii,{}),(0,U.jsx)(ii,{})]}),(0,U.jsx)(ai,{children:`This may take a few minutes. You can keep building out your agent.`})]}):t===`ready`?(0,U.jsxs)(oi,{children:[(0,U.jsx)(E,{"aria-hidden":`true`}),(0,U.jsx)(si,{children:e}),(0,U.jsx)(ci,{type:`button`,onClick:i,"aria-label":`Remove ${e}`,children:(0,U.jsx)(Qn,{})})]}):(0,U.jsx)(ei,{type:`button`,$active:n,onClick:r,onDragOver:a,onDragLeave:o,onDrop:s,children:`Drag and drop policies here.`})}function Vi({onClose:e,onComplete:t,onDoneForNow:n}){let[r,i]=(0,I.useState)(1),[a,o]=(0,I.useState)(Ar[0].id),[s,c]=(0,I.useState)({}),[l,u]=(0,I.useState)({}),[d,f]=(0,I.useState)(!1),[p,m]=(0,I.useState)([]),[h,g]=(0,I.useState)([]),[_,v]=(0,I.useState)(`workflows`),[y,x]=(0,I.useState)(!1),S=(0,I.useRef)([]),C=(0,I.useRef)(()=>{}),w=Ar.find(e=>e.id===a)||Ar[0],T=w.addOns||Mr,D=s[a]||{},k=l[a]||`empty`,A=p.includes(a),j=h.includes(a),M=(e,t)=>u(n=>({...n,[e]:t})),N=()=>{y?t?.():e?.()};C.current=N,(0,I.useEffect)(()=>{let e=e=>{e.key===`Escape`&&C.current()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,I.useEffect)(()=>()=>{S.current.forEach(e=>window.clearTimeout(e))},[]);let ee=e=>{c(t=>{let n=t[a]||{};return{...t,[a]:{...n,[e]:!n[e]}}})},P=()=>{let e=a;f(!1),M(e,`processing`);let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?800:kr(Pr),n=window.setTimeout(()=>{u(t=>t[e]===`processing`?{...t,[e]:`ready`}:t)},t);S.current.push(n)};return(0,qe.createPortal)((0,U.jsx)(Rr,{onMouseDown:N,children:_===`test`?(0,U.jsx)(Er,{test:w.test,onClose:N,onDoneForNow:()=>{n?n():N()},onBackToWorkflow:()=>v(`workflows`),onBuildNextWorkflow:()=>{let e=a;x(!0),m(t=>t.includes(e)?t:[...t,e]);let t=Ar.findIndex(t=>t.id===e);o(Ar[Math.min(t+1,Ar.length-1)].id),i(1),v(`workflows`)}}):(0,U.jsxs)(zr,{role:`dialog`,"aria-labelledby":`retail-workflows-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,U.jsxs)(Br,{children:[(0,U.jsx)(Vr,{children:(0,U.jsxs)(Hr,{children:[(0,U.jsxs)(Ur,{children:[`Step `,r,` of 2`]}),r===1?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Wr,{id:`retail-workflows-title`,children:`Give it some retail skills`}),(0,U.jsx)(Gr,{children:`Show your AI agent how to handle your most common retail requests.`}),(0,U.jsx)(Kr,{children:Ar.map(e=>{let t=p.includes(e.id);return(0,U.jsxs)(qr,{type:`button`,$selected:e.id===a,onClick:()=>{o(e.id),e.preview&&i(2)},children:[(0,U.jsx)(Jr,{"aria-hidden":`true`,$added:t,children:t?(0,U.jsx)($n,{}):(0,U.jsx)(E,{})}),(0,U.jsxs)(Xr,{children:[(0,U.jsx)(Zr,{children:e.title}),t?(0,U.jsx)(Yr,{children:`Added`}):null]})]},e.id)})})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Wr,{id:`retail-workflows-title`,children:w.stepTitle||w.title}),(0,U.jsx)(Gr,{children:w.description||jr}),(0,U.jsx)(Qr,{children:`Add your policies (optional)`}),(0,U.jsx)($r,{children:`Give it existing documentation so it does it your way.`}),(0,U.jsx)(Bi,{docName:w.doc||Nr,docState:k,isDragOver:d,onPopulate:P,onClear:()=>{M(a,`empty`)},onDragOver:e=>{e.preventDefault(),f(!0)},onDragLeave:()=>f(!1),onDrop:e=>{e.preventDefault(),P()}}),w.hideRelatedWorkflows?null:(0,U.jsxs)(li,{children:[(0,U.jsx)(Qr,{children:`Add related workflows (optional)`}),(0,U.jsx)(Gr,{children:`Get your AI agent to handle more.`}),T.map(e=>{let t=!!D[e.id];return(0,U.jsxs)(ui,{role:`checkbox`,"aria-checked":t,tabIndex:0,onClick:()=>ee(e.id),onKeyDown:t=>{(t.key===` `||t.key===`Enter`)&&(t.preventDefault(),ee(e.id))},children:[(0,U.jsx)(di,{$checked:t,"aria-hidden":`true`,children:t?(0,U.jsx)(O,{}):null}),(0,U.jsxs)(`span`,{children:[(0,U.jsx)(fi,{children:e.title}),(0,U.jsx)(pi,{children:e.description})]})]},e.id)})]})]})]})}),(0,U.jsxs)(xi,{children:[(0,U.jsx)(Si,{type:`button`,onClick:N,"aria-label":`Close`,children:(0,U.jsx)(b,{})}),(0,U.jsx)(Ci,{children:`Retail workflow`}),(0,U.jsx)(zi,{workflow:w,addons:D,docState:k,onPublish:()=>{if(p.includes(a)||h.includes(a))return;let e=a;g(t=>t.includes(e)?t:[...t,e]);let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?800:kr(Fr),n=window.setTimeout(()=>{m(t=>t.includes(e)?t:[...t,e]),g(t=>t.filter(t=>t!==e))},t);S.current.push(n)},isPublishing:j,isPublished:A})]})]}),(0,U.jsxs)(mi,{children:[(0,U.jsx)(gi,{type:`button`,onClick:N,children:`Close`}),(0,U.jsx)(hi,{children:r===1?(0,U.jsx)(_i,{type:`button`,onClick:()=>i(2),children:`Next`}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(gi,{type:`button`,onClick:()=>i(1),children:`Back`}),A?(0,U.jsx)(vi,{type:`button`,onClick:()=>{x(!0),v(`test`)},children:`Test your AI agent again`}):(0,U.jsx)(Zn,{content:`Please save before testing in your AI agent.`,placement:`top`,type:`dark`,zIndex:1100,children:(0,U.jsx)(bi,{children:(0,U.jsx)(yi,{type:`button`,disabled:!0,children:`Test your AI agent again`})})})]})})]})]})}),document.body)}var Hi=(0,I.forwardRef)(({title:e,titleId:t,...n},r)=>(0,U.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,U.jsx)(`title`,{id:t,children:e}):null,(0,U.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M1.74 3.86c.56-.84 1.28-1.56 2.12-2.12M.65 9.51C.55 9.02.5 8.52.5 8c0-.51.05-1.01.15-1.5m3.21 7.75a7.474 7.474 0 01-2.11-2.12m7.76 3.22c-.49.1-.99.15-1.51.15-.51 0-1.02-.05-1.5-.15m7.76-3.21c-.56.84-1.28 1.56-2.12 2.12m3.21-7.76c.1.48.15.99.15 1.5s-.05 1.02-.15 1.5m-3.22-7.76c.84.56 1.57 1.28 2.13 2.12M6.5.65C6.98.55 7.49.5 8 .5s1.02.05 1.5.15`})]})),Ui=``+new URL(`retail-done-illustration-C1JnXxge.png`,import.meta.url).href,Wi=[`Set up support channels`,`Added automated refund workflows`,`Added order management and tracking`,`Added returns and exchanges workflows`],Gi=[`Expand knowledge base`,`Add more automated retail workflows`],Ki=a`
  from { opacity: 0; }
  to { opacity: 1; }
`,qi=a`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Ji=e.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  animation: ${Ki} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Yi=e.div`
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
  animation: ${qi} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Xi=e.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 448px;
  background: #eff9e6;
  overflow: hidden;
`,Zi=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 410px;
  max-width: 100%;
  padding: 48px 40px;
  flex-shrink: 0;
`,Qi=e.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: #2f3941;
`,$i=e.p`
  margin: 0 0 32px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3941;
`,ea=e.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,ta=e.li`
  display: flex;
  align-items: flex-start;
  gap: 11px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  font-weight: ${({$done:e})=>e?600:400};
  color: #2f3941;
`,na=e.span`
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
`,ra=e.span`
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
`,ia=e.img`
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
`,aa=e.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 24px 48px 24px 40px;
  background: #fff;
`,oa=e.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  max-width: 562px;
  margin-right: auto;
`,sa=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: #2f3941;
`,ca=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3941;
`,la=e.button`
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
`,ua=e.button`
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
`;function da({onSeePlans:e,onKeepExploring:t,onClose:n}){let r=(0,I.useRef)(n);return r.current=n,(0,I.useEffect)(()=>{let e=e=>{e.key===`Escape`&&r.current?.()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,qe.createPortal)((0,U.jsx)(Ji,{onMouseDown:n,children:(0,U.jsxs)(Yi,{role:`dialog`,"aria-labelledby":`retail-done-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,U.jsxs)(Xi,{children:[(0,U.jsxs)(Zi,{children:[(0,U.jsx)(Qi,{id:`retail-done-title`,children:`Look at that, you built an AI agent`}),(0,U.jsx)($i,{children:`See how quick that was? You can always change things in the Admin Center later on.`}),(0,U.jsxs)(ea,{children:[Wi.map(e=>(0,U.jsxs)(ta,{$done:!0,children:[(0,U.jsx)(na,{"aria-hidden":`true`,children:(0,U.jsx)(je,{})}),e]},e)),Gi.map(e=>(0,U.jsxs)(ta,{children:[(0,U.jsx)(ra,{"aria-hidden":`true`,children:(0,U.jsx)(Hi,{})}),e]},e))]})]}),(0,U.jsx)(ia,{src:Ui,alt:``})]}),(0,U.jsxs)(aa,{children:[(0,U.jsxs)(oa,{children:[(0,U.jsx)(sa,{children:`Great progress, there’s more to see ahead`}),(0,U.jsx)(ca,{children:`Everything you’ve done is safely saved. You can go forth and explore Zendesk and when you’re ready to improve your AI agent, jumping back in will be smooth and easy.`})]}),(0,U.jsx)(la,{type:`button`,onClick:e,children:`See plan options`}),(0,U.jsx)(ua,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})}),document.body)}var q=d,J={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},fa=q.white,pa=q.white;q.white,q.white;var Y=`cubic-bezier(0.16, 1, 0.3, 1)`,ma=`cubic-bezier(0.33, 0, 0.2, 1)`,X=360,ha=720,ga=1e3,_a=216,va=392,ya=`100%`,ba=s`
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
`;a`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`;var xa=a`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,Sa=a`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,Ca=560,wa=a`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ta=a`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Ea=a`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,Da=a`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,Oa=a`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,ka=e.div`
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
`,Aa=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,ja=e.section`
  margin-bottom: 40px;
`,Ma=e.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,Na=e(S)`
  width: 18px;
  height: 18px;
  color: ${J.accent};
  flex-shrink: 0;
`,Pa=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Fa=e.button`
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
`;function Ia(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function La({children:e}){let t=Ia();return(0,U.jsx)(Fa,{type:`button`,onMouseMove:t,children:e})}var Ra=e.span`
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
`;function za({children:e,icon:t,...n}){let r=Ia();return(0,U.jsxs)(Fa,{type:`button`,onMouseMove:r,...n,children:[t&&(0,U.jsx)(Ra,{children:(0,U.jsx)(t,{"aria-hidden":`true`})}),e]})}var Ba=e.button`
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
`;function Va({children:e,icon:t,...n}){return(0,U.jsxs)(Ba,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,U.jsx)(t,{"aria-hidden":`true`}),e]})}var Ha=e.div`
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
`,Ua=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Wa=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,Ga=e.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,Ka=e.div`
  height: 100%;
  background: ${J.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,qa=e(le)`
  && {
    margin: 0;
    color: ${J.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,Ja=e.div`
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
`,Ya=e.div`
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
`,Xa=e.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
`,Za=e.div`
  position: absolute;
  left: 0;
  width: ${ya};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?pa:fa};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${X}ms ${Y},
    height ${X}ms ${Y};

  ${({$wiping:e})=>e&&r`
      animation: ${xa} ${ha}ms ${ma} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,Qa=e.div`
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
`,$a=e.div`
  position: absolute;
  left: 0;
  top: ${({$top:e,$height:t})=>e+t/2}px;
  transform: translate(-50%, -50%);
  width: ${_a}px;
  height: ${_a}px;
  pointer-events: none;
  z-index: 1;
  opacity: 1;

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
  }
`,eo=e.button`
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
`,to=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${Sa} ${X}ms ${Y} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,no=e.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${X}ms ${Y};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,ro=e.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 32px;
`,io=e.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${Sa} ${X}ms ${Y} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ao=e.span`
  display: inline-flex;
  transition: transform ${X}ms ${Y};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,oo=e.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&r`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,so=e.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,co=e.span`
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

  ${({$done:e})=>e&&r`
      animation: ${Oa} 0.32s ${Y} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,lo=e.span`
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
`,uo=e.button`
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
`,fo=e(uo)`
  height: 40px;
  padding: 10px 16px;
  background: ${J.emphasis};
  color: ${q.white};
`,po=e(uo)`
  background: transparent;
  color: ${J.emphasis};
`,mo=e.button`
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
`,ho=e.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,go=e.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
  white-space: nowrap;
`,_o=e.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${J.eyebrowFg};
  white-space: nowrap;
`,vo=a`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,yo=a`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,bo=e.div`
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
  animation: ${({$closing:e})=>e?r`
          ${yo} 0.22s ease-in both
        `:r`
          ${vo} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,xo=e.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${J.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,So=e.div`
  flex: 1 1 0;
  min-width: 0;
`,Co=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${J.successFg};
`,wo=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
`,To=e.button`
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
`,Eo=3200,Do=220;function Oo({onDismiss:e}){let[t,n]=(0,I.useState)(!1);return(0,I.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),Eo);return()=>window.clearTimeout(e)},[]),(0,I.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,Do);return()=>window.clearTimeout(n)},[t,e]),(0,U.jsxs)(bo,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,U.jsx)(xo,{"aria-hidden":`true`,children:(0,U.jsx)(A,{})}),(0,U.jsxs)(So,{children:[(0,U.jsx)(Co,{children:`Copied email to clipboard`}),(0,U.jsx)(wo,{children:`Send an email to see how your support is shaping up`})]}),(0,U.jsx)(To,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,U.jsx)(b,{})})]})}var ko={primary:fo,basic:po};function Ao(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,U.jsx)(Va,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,U.jsx)(za,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,U.jsxs)(mo,{type:`button`,onClick:e.onClick,...t,children:[(0,U.jsx)(we,{"aria-hidden":`true`}),(0,U.jsxs)(ho,{children:[(0,U.jsx)(go,{children:e.label}),(0,U.jsx)(_o,{children:e.sublabel})]})]},e.label);let n=ko[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,U.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,U.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,U.jsx)(i,{"aria-hidden":`true`})]},e.label)}function jo(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,U.jsxs)(No,{children:[t&&(0,U.jsxs)(Po,{children:[(0,U.jsx)(Fo,{children:`For admins like you`}),Ao(t)]}),n&&(0,U.jsxs)(Po,{children:[(0,U.jsx)(Fo,{children:`For your team`}),Ao(n)]})]})}var Mo=(0,I.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:l,onToggleDone:u},d){let f=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),l())},p=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},m=(0,U.jsxs)(so,{"data-accordion-chrome":!0,$open:t,children:[t?(0,U.jsx)(T,{isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,U.jsx)(P,{style:{margin:0,color:J.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,U.jsx)(le,{style:{margin:0,color:J.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,U.jsxs)(Qa,{ref:d,"data-v6-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[(0,U.jsxs)(oo,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:l,onKeyDown:t?void 0:f,"aria-expanded":t?void 0:!1,children:[(0,U.jsx)(co,{"data-accordion-control":!0,$done:n,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),n?t?u(e):l():u(e)},onKeyDown:e=>p(e,e=>{n?t?u(e):l():u(e)}),"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,U.jsx)(w,{"aria-hidden":`true`}):(0,U.jsx)(Te,{"aria-hidden":`true`})}),m,(0,U.jsx)(lo,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),l()},onKeyDown:e=>p(e,()=>l()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,U.jsx)(ao,{$open:t,"aria-hidden":`true`,children:(0,U.jsx)(y,{})})})]}),(0,U.jsx)(no,{$open:t,children:(0,U.jsxs)(ro,{children:[t&&s.length>0&&(0,U.jsx)(io,{children:c===`copilot-columns`?jo(s):s.map(e=>Ao(e))}),t&&(0,U.jsx)(to,{children:(0,U.jsx)(eo,{type:`button`,onClick:u,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),No=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
  width: 100%;
`,Po=e.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
`,Fo=e.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${J.emphasis};
`,Io=e.div`
  position: relative;
  flex: 0 0 ${va}px;
  width: ${va}px;
  min-width: ${va}px;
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
`,Lo=e.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${Ca}ms ${Y}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ro=e.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,zo=e.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e})=>e?r`${e} ${X}ms ${Y} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function Bo(e,t){return e&&t?J.green100:J.blue200}var Vo=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],Ho={"ai-agent":N,knowledge:ue,"retail-workflows":te,copilot:Oe,default:Ee},Uo={"ai-agent":se,knowledge:ie,"retail-workflows":ee,copilot:`Copilot knowledge illustration`},Wo=`support@joescoffee.zendesk.com`;function Go(e){return e?[{label:`Ask AI agent customer questions`,icon:be,variant:`primary`}]:[{label:`Create an AI agent`,icon:be,variant:`primary`}]}function Ko(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function qo(e){return e?`Your AI agent can handle retail requests from start to finish.`:`Show your AI agent how to handle returns, orders, deliveries, and more.`}function Jo(e,t=!1){return e.id===`ai-agent`?Ko(t):e.id===`retail-workflows`?qo(t):e.description}var Z=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:be,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:Se,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`retail-workflows`,title:`Give it some retail skills`,description:`Show your AI agent how to handle returns, orders, deliveries, and more.`,actions:[{label:`Add retail workflows`,icon:Me,variant:`primary`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:xe,variant:`primary`},{label:`Share support email`,sublabel:Wo,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:Ce,variant:`primary`}]}],Yo=Z.length;function Xo(e){return e?Z.findIndex(t=>t.id===e):-1}function Zo(e){return e===`knowledge`}function Qo(e){return e===`copilot`}var $o=`idle`;function es(e,t){return e&&t?t:$o}function ts(e){return e===$o?De:Ho[e]||Ho.default}function ns(e,t){let n=ts(e);return e!==`retail-workflows`||!n||!t?n:`${n}${n.includes(`?`)?`&`:`?`}play=${t}`}function rs(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v6-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function is({aiGlowOpen:e,openRowDone:t}){return e?(0,U.jsx)($a,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,U.jsx)(`img`,{src:t?ke:Ae,alt:``})}):null}function as({taskId:e,active:t,done:n}){let r=es(t,e),i=(0,I.useRef)(r),a=(0,I.useRef)(!0),o=(0,I.useRef)(+(r===`retail-workflows`)),s=(0,I.useRef)(r);r===`retail-workflows`&&s.current!==r&&(o.current+=1),s.current=r;let[c,l]=(0,I.useState)(!1),[u,d]=(0,I.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,I.useEffect)(()=>{l(!0)},[]),(0,I.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=Xo(e===$o?null:e),n=Xo(r===$o?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),d({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===$o});let s=window.setTimeout(()=>{d({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},X);return()=>window.clearTimeout(s)},[r]);let f=Bo(t,n),p=u.incomingVisualKey??r,m=p===$o,h=Zo(p),g=Qo(p),_=u.direction>0?wa:Ta,v=u.direction>0?Ea:Da;return(0,U.jsxs)(Io,{"aria-hidden":`true`,children:[(0,U.jsx)(Lo,{$color:f,$animate:c}),(0,U.jsxs)(Ro,{children:[u.outgoingVisualKey&&(0,U.jsx)(zo,{$layered:!0,$idleVisual:u.outgoingVisualKey===$o,$copilotVisual:Qo(u.outgoingVisualKey),$knowledgeVisual:Zo(u.outgoingVisualKey),$animation:v,src:ns(u.outgoingVisualKey,o.current),alt:``},u.outgoingVisualKey),p&&(0,U.jsx)(zo,{$layered:!!u.outgoingVisualKey,$idleVisual:m,$copilotVisual:g,$knowledgeVisual:h,$animation:u.outgoingVisualKey||u.animateEnter?_:void 0,src:ns(p,o.current),alt:m?``:Uo[p]??``},p===`retail-workflows`?`${p}-${o.current}`:p)]})]})}function os(){let e=Z[0];return(0,U.jsx)(Mo,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:Jo(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function ss({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,I.useRef)(e).current,a=r&&!i,[o,s]=(0,I.useState)(()=>r?null:Z[0].id),[c,l]=(0,I.useState)({}),[u,d]=(0,I.useState)(null),[f,p]=(0,I.useState)(null),[m,h]=(0,I.useState)(!1),g=(0,I.useRef)(c),_=(0,I.useRef)(0),v=(0,I.useRef)(null),[y,b]=(0,I.useState)(null),[x,S]=(0,I.useState)(null),C=(0,I.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),w=(0,I.useCallback)(()=>{let e=v.current,{openRowGradient:t,aiGlowOpen:n}=rs(e,o);b(t),S(n)},[o]);(0,I.useEffect)(()=>{g.current=c},[c]),(0,I.useEffect)(()=>()=>window.clearTimeout(_.current),[]),(0,I.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),ha);return()=>window.clearTimeout(e)},[u]),(0,I.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let E=o?C(o):!1,D=e=>{s(t=>t===e?null:e)},O=(0,I.useCallback)(e=>{g.current[e]||(s(e),d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(_.current),_.current=window.setTimeout(()=>{let t=g.current,n=Z.findIndex(t=>t.id===e),r=[...Z.slice(n+1),...Z.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},ga))},[]),k=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(_.current),d(null),l(t=>({...t,[e]:!1})),s(e);return}O(e)},A=()=>p(null),N=()=>{p(null),O(`retail-workflows`)},ee=()=>{p(null),ce(!0)},te=Z.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),ie=te===Yo,[ae,oe]=(0,I.useState)(!1),[se,ce]=(0,I.useState)(!1),[le,ue]=(0,I.useState)(null),[me,he]=(0,I.useState)(!1),[ge,F]=(0,I.useState)(!1),_e=(0,I.useRef)(!1);(0,I.useEffect)(()=>{ie&&!_e.current&&(_e.current=!0,oe(!0))},[ie]);let ve=(0,I.useCallback)(()=>{oe(!1),ue(`success`),he(!0)},[]),ye=(0,I.useCallback)(()=>{ce(!1),ue(`retail`),he(!0)},[]),be=(0,I.useCallback)(()=>{ce(!1),O(`retail-workflows`)},[O]),xe=(0,I.useCallback)(()=>{oe(!1),F(!0)},[]),Se=(0,I.useCallback)(()=>{he(!1),le===`retail`?ce(!0):oe(!0),ue(null)},[le]),Ce=(0,I.useCallback)(()=>{he(!1),F(!0)},[]);(0,I.useLayoutEffect)(()=>{w();let e=v.current;if(!e)return;let t=o?e.querySelector(`[data-v6-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(w);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,w),()=>{n.disconnect(),window.removeEventListener(`resize`,w)}},[o,w,i,t,u,c]);let we=(0,I.useCallback)(async()=>{try{await navigator.clipboard.writeText(Wo)}catch{let e=document.createElement(`textarea`);e.value=Wo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}h(!0)},[]),Te=(0,I.useCallback)(()=>h(!1),[]),Ee=(e,t=!1)=>(e.id===`ai-agent`?Go(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>p(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>p(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>p(`articles`)}:e.id===`retail-workflows`&&t.label===`Add retail workflows`?{...t,onClick:()=>p(`retail-workflows`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>p(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:we}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>p(`invite-team`)}:t),De=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,U.jsx)(Mo,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:Jo(e,!1),actions:Ee(e,!1),actionsLayout:e.layout,onToggle:()=>D(e.id),onToggleDone:t=>k(e.id,t)},e.id);if(s&&i)return(0,U.jsx)(Mo,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:Jo(e,!0),actions:Ee(e,!0),actionsLayout:e.layout,onToggle:()=>D(e.id),onToggleDone:t=>k(e.id,t)},e.id);let l=!a&&o===e.id,d=e.id===`ai-agent`?C(`ai-agent`):!!c[e.id];return(0,U.jsx)(Mo,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:Jo(e,d),actions:Ee(e,d),actionsLayout:e.layout,onToggle:()=>D(e.id),onToggleDone:t=>k(e.id,t)},e.id)},Oe=a&&o===`ai-agent`,ke=Oe?`ai-agent`:o,Ae=Oe||!a&&!!o,je=Oe?!1:ke?C(ke):!1;return ge?(0,U.jsx)(Bs,{}):(0,U.jsxs)(ka,{"aria-label":`Launchpad`,children:[(0,U.jsx)(ba,{}),(0,U.jsx)(ds,{}),(0,U.jsx)(fs,{}),(0,U.jsxs)(`section`,{children:[(0,U.jsxs)(Ha,{children:[(0,U.jsxs)(Ua,{children:[(0,U.jsx)(T,{tag:`h2`,style:{margin:0,color:J.defaultFg},children:`Set up your trial essentials`}),(0,U.jsx)(P,{style:{margin:0,color:J.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,U.jsxs)(Wa,{children:[(0,U.jsxs)(qa,{children:[te,` of `,Yo,` completed`]}),(0,U.jsx)(Ga,{children:(0,U.jsx)(Ka,{style:{width:`${te/Yo*100}%`}})})]})]}),(0,U.jsxs)(Ja,{children:[(0,U.jsxs)(Ya,{ref:v,children:[(0,U.jsx)(is,{aiGlowOpen:x,openRowDone:E}),y&&u===o&&(0,U.jsx)(Za,{$top:y.top,$height:y.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,U.jsx)(Xa,{"data-v6-accordion":!0,children:Z.map(e=>De(e))})]}),(0,U.jsx)(as,{taskId:ke,active:Ae,done:je})]})]}),f===`articles`&&(0,U.jsx)(fe,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>p(null),onResolved:()=>p(null)}),f===`add`&&(0,U.jsx)(re,{onClose:()=>p(null)}),f===`retail-workflows`&&(0,U.jsx)(Vi,{onClose:A,onComplete:N,onDoneForNow:ee}),f===`ask-agent`&&(0,U.jsx)(ne,{onClose:()=>p(null)}),f===`connect-email`&&(0,U.jsx)(de,{onClose:()=>p(null)}),f===`invite-team`&&(0,U.jsx)(pe,{onClose:()=>p(null)}),se&&!me&&(0,U.jsx)(da,{onSeePlans:ye,onKeepExploring:be,onClose:()=>ce(!1)}),ae&&!me&&(0,U.jsx)(j,{onSeePlans:ve,onKeepExploring:xe,onClose:()=>oe(!1)}),me&&(0,U.jsx)(M,{onNotNow:Ce,onClose:Se}),m&&(0,qe.createPortal)((0,U.jsx)(Oo,{onDismiss:Te}),document.body)]})}var cs=()=>Object.fromEntries(Z.map(e=>[e.id,!0]));function ls(){let[e,t]=(0,I.useState)(null),[n,r]=(0,I.useState)(cs),[i,a]=(0,I.useState)(null),[o,s]=(0,I.useState)(null),[c,l]=(0,I.useState)(!1),u=(0,I.useRef)(null),[d,f]=(0,I.useState)(null),[p,m]=(0,I.useState)(null),h=(0,I.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=rs(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,I.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),ha);return()=>window.clearTimeout(e)},[i]),(0,I.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v6-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},y=(0,I.useCallback)(async()=>{try{await navigator.clipboard.writeText(Wo)}catch{let e=document.createElement(`textarea`);e.value=Wo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,I.useCallback)(()=>l(!1),[]),x=(e,t=!1)=>(e.id===`ai-agent`?Go(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`retail-workflows`&&t.label===`Add retail workflows`?{...t,onClick:()=>s(`retail-workflows`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(ba,{}),(0,U.jsxs)(Ja,{children:[(0,U.jsxs)(Ya,{ref:u,children:[(0,U.jsx)(is,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,U.jsx)(Za,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,U.jsx)(Xa,{"data-v6-accordion":!0,children:Z.map(t=>{let r=!!n[t.id];return(0,U.jsx)(Mo,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:Jo(t,r),actions:x(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,U.jsx)(as,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,U.jsx)(fe,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,U.jsx)(re,{onClose:()=>s(null)}),o===`retail-workflows`&&(0,U.jsx)(Vi,{onClose:()=>s(null)}),o===`ask-agent`&&(0,U.jsx)(ne,{onClose:()=>s(null)}),o===`connect-email`&&(0,U.jsx)(de,{onClose:()=>s(null)}),o===`invite-team`&&(0,U.jsx)(pe,{onClose:()=>s(null)}),c&&(0,qe.createPortal)((0,U.jsx)(Oo,{onDismiss:b}),document.body)]})}var us=ka;function ds(){return(0,U.jsxs)(Aa,{children:[(0,U.jsx)(le,{style:{margin:0,color:J.eyebrowFg},children:`Launchpad`}),(0,U.jsx)(k,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:J.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function fs(){return(0,U.jsxs)(ja,{children:[(0,U.jsxs)(Ma,{children:[(0,U.jsx)(T,{style:{margin:0,color:J.defaultFg},children:`Get help from admin copilot`}),(0,U.jsx)(Na,{"aria-hidden":`true`})]}),(0,U.jsx)(Pa,{children:Vo.map(e=>(0,U.jsx)(La,{children:e},e))})]})}var ps=d,Q={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},ms=1800,hs=110,gs=`cubic-bezier(0.16, 1, 0.3, 1)`,_s=392,vs=a`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ys=e.section`
  animation: ${vs} 0.55s ${gs} both;
  animation-delay: ${({$index:e=0})=>e*hs}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,bs=e.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,xs=e.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Ss=e.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 32px 40px;
  border: 1px solid ${Q.cardBorder};
  border-radius: 16px;
  background: ${ps.white};

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`,Cs=e.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,ws=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Ts=e.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,Es=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Ds=e.div`
  display: flex;
  border-bottom: 1px solid ${Q.cardBorder};
`,Os=e.button`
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
`,ks=e.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${ps.white};
  border-radius: 16px;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,As=e.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${Q.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${ps.white};
  overflow: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${Q.cardBorder};
    border-bottom: none;
  }
`,js=e.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Q.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,Ms=e.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,Ns=e(le)`
  && {
    margin: 0;
    color: ${Q.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,Ps=e.button`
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
  color: ${ps.grey[600]};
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
`,Fs=e.div`
  flex: 0 0 ${_s}px;
  width: ${_s}px;
  min-width: ${_s}px;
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
`,Is=[`{More stuff}`,`Trial essentials`];Is[0];var Ls=Is[1],Rs=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function zs(){let[e,t]=(0,I.useState)(Is[0]);return(0,U.jsxs)(us,{"aria-label":`Launchpad`,children:[(0,U.jsx)(ys,{$index:0,children:(0,U.jsx)(ds,{})}),(0,U.jsxs)(bs,{children:[(0,U.jsx)(ys,{$index:1,children:(0,U.jsx)(fs,{})}),(0,U.jsx)(ys,{$index:2,children:(0,U.jsxs)(xs,{children:[(0,U.jsx)(T,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Team performance`}),(0,U.jsxs)(Ss,{children:[(0,U.jsx)(Cs,{children:(0,U.jsx)(ae,{"aria-hidden":`true`})}),(0,U.jsxs)(ws,{children:[(0,U.jsx)(P,{isBold:!0,style:{margin:0,color:Q.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,U.jsx)(P,{style:{margin:0,color:Q.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,U.jsx)(ys,{$index:3,children:(0,U.jsxs)(xs,{children:[(0,U.jsx)(Ts,{children:(0,U.jsxs)(Es,{children:[(0,U.jsx)(T,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Keep exploring`}),(0,U.jsx)(le,{style:{margin:0,color:Q.descFg},children:`Get the most out of your x-day trial`})]})}),(0,U.jsx)(Ds,{role:`tablist`,children:Is.map(n=>(0,U.jsx)(Os,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===Ls?(0,U.jsx)(ls,{}):(0,U.jsxs)(ks,{children:[(0,U.jsx)(As,{children:Rs.map(e=>(0,U.jsxs)(js,{children:[(0,U.jsxs)(Ms,{children:[(0,U.jsx)(P,{style:{margin:0,color:Q.defaultFg},children:e.title}),(0,U.jsx)(Ns,{children:e.subtitle})]}),(0,U.jsx)(Ps,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,U.jsx)(y,{"aria-hidden":`true`})})]},e.id))}),(0,U.jsx)(Fs,{"aria-hidden":`true`,children:(0,U.jsx)(`img`,{src:Ee,alt:``})})]})]})})]})]})}function Bs(){let[e,t]=(0,I.useState)(!1);return(0,I.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),ms);return()=>window.clearTimeout(e)},[]),e?(0,U.jsx)(zs,{}):(0,U.jsx)(oe,{})}var Vs=d,$={titleFg:`#2f3941`,descFg:`#5c6970`,labelFg:`#2f3941`,linkFg:`#1f73b7`,emphasis:`#2f3130`,inputBorder:`#d8dcde`,inputFocusBorder:`#1f73b7`,placeholderFg:`#68737d`,footerBorder:`#e8eaec`,logoFg:`#03363d`,successFg:`#037f52`,spinnerTrack:`rgba(41, 50, 57, 0.16)`,heroGradient:`linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)`},Hs=a`
  from { opacity: 0; }
  to { opacity: 1; }
`,Us=a`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,Ws=e.div`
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
  animation: ${Hs} 0.24s ease-out both;

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Gs=e.div`
  display: flex;
  width: 100%;
  max-width: 880px;
  min-height: 560px;
  flex-shrink: 0;
  box-sizing: border-box;
  background: ${Vs.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${Us} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    flex-direction: column;
    min-height: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ks=e.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,qs=e.div`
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
`,Js=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 860px) {
    gap: 10px;
  }
`,Ys=e.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${$.titleFg};
`,Xs=e.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.descFg};
`,Zs=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`,Qs=e.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${$.labelFg};
`,$s=e.input`
  width: 100%;
  box-sizing: border-box;
  height: 40px;
  padding: 10px 12px;
  border: 1px solid ${$.inputBorder};
  border-radius: 4px;
  background: ${Vs.white};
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
`,ec=e.button`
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
`,tc=e.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${$.footerBorder};
`,nc=e.button`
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
`,rc=e.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 64px;
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 99px;
  background: ${$.emphasis};
  color: ${Vs.white};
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
`,ic=a`
  0%, 80%, 100% { opacity: 0.28; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`,ac=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 24px;
  height: 24px;
`,oc=e.span`
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: ${Vs.white};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${ic} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`,sc=e(tc)`
  gap: 12px;
`,cc=e.div`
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
`,lc=e.div`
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
`,uc=e(lc)`
  display: none;

  @media (max-width: 860px) {
    display: block;
    max-width: none;
    width: 100%;
    max-height: 140px;
    aspect-ratio: 2 / 1;
    border-radius: 12px;
  }
`,dc=e.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,fc=e.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 600px;
  box-sizing: border-box;
  padding: 32px 40px 40px;
  background: ${Vs.white};
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  animation: ${Us} 0.26s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 480px) {
    padding: 24px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,pc=e.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Vs.black};
`,mc=e.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 21px;
`,hc=a`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,gc=e.li`
  display: flex;
  align-items: center;
  gap: 12px;
  animation: ${hc} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,_c=e.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 16px;
`,vc=a`
  to { transform: rotate(360deg); }
`,yc=e.span`
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid ${$.spinnerTrack};
  border-top-color: ${$.successFg};
  animation: ${vc} 0.7s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,bc=e.span`
  display: inline-flex;
  color: ${$.successFg};

  svg {
    width: 16px;
    height: 16px;
  }
`,xc=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.titleFg};

  strong {
    font-weight: 700;
  }
`,Sc=e.ul`
  list-style: none;
  margin: 4px 0 0;
  padding: 8px 0 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Cc=e.li`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  font-style: italic;
  color: ${$.descFg};
  animation: ${hc} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,wc=3e4,Tc=[`Commerce agent`,`“Where is my order” agent`,`Returns, refunds, and exchanges`];function Ec({onComplete:e}){let t=[`Setting up support channels for your customers`,`Creating views and ticket fields related to your business`,(0,U.jsxs)(U.Fragment,{children:[`Creating starter `,(0,U.jsx)(`strong`,{children:`retail`}),` workflows to automate 35% of your contacts`]})],[n,r]=(0,I.useState)(()=>t.map(()=>`hidden`)),[i,a]=(0,I.useState)(0),o=(0,I.useRef)(e);return(0,I.useEffect)(()=>{o.current=e}),(0,I.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=e?800:kr(wc),i=e?120:kr(5e3),s=e?20:kr(400),c=e?640:kr(26e3),l=s+3*i,u=i;r(t.map(()=>`hidden`)),a(0);let d=[];return t.forEach((e,n)=>{let a=s+n*i,o=n===t.length-1?c:a+i;d.push(setTimeout(()=>{r(e=>{let t=[...e];return t[n]=`loading`,t})},a)),d.push(setTimeout(()=>{r(e=>{let t=[...e];return t[n]=`done`,t})},o))}),Tc.forEach((e,t)=>{d.push(setTimeout(()=>{a(e=>Math.max(e,t+1))},l+t*u))}),d.push(setTimeout(()=>{o.current?.()},n)),()=>d.forEach(clearTimeout)},[]),(0,U.jsxs)(fc,{role:`dialog`,"aria-labelledby":`retail-loading-title`,"aria-busy":`true`,children:[(0,U.jsx)(pc,{id:`retail-loading-title`,children:`Setting up your Zendesk trial`}),(0,U.jsx)(mc,{children:t.map((e,t)=>n[t]===`hidden`?null:(0,U.jsxs)(gc,{style:{alignItems:`flex-start`,flexWrap:`wrap`},children:[(0,U.jsx)(_c,{"aria-hidden":`true`,children:n[t]===`done`?(0,U.jsx)(bc,{children:(0,U.jsx)(_e,{})}):(0,U.jsx)(yc,{})}),(0,U.jsxs)(`div`,{children:[(0,U.jsx)(xc,{children:e}),t===2&&i>0&&(0,U.jsx)(Sc,{children:Tc.slice(0,i).map(e=>(0,U.jsx)(Cc,{children:e},e))})]})]},t))})]})}var Dc=5e3;function Oc(){return(0,U.jsxs)(ac,{"aria-hidden":`true`,children:[(0,U.jsx)(oc,{}),(0,U.jsx)(oc,{}),(0,U.jsx)(oc,{})]})}function kc({onComplete:e,onSkip:t}){let[n,r]=(0,I.useState)(`https://www.forgeathletics.com`),[i,a]=(0,I.useState)(`welcome`),[o,s]=(0,I.useState)(!1);(0,I.useEffect)(()=>{if(!o)return;let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?400:kr(Dc),t=setTimeout(()=>{s(!1),a(`retail`)},e);return()=>clearTimeout(t)},[o]);let c=()=>{!n.trim()||o||s(!0)};if(i===`loading`)return(0,qe.createPortal)((0,U.jsx)(Ws,{children:(0,U.jsx)(Ec,{onComplete:e})}),document.body);let l=i===`retail`;return(0,qe.createPortal)((0,U.jsx)(Ws,{children:(0,U.jsxs)(Gs,{role:`dialog`,"aria-labelledby":l?`trial-retail-title`:`trial-welcome-title`,"aria-busy":o,children:[(0,U.jsxs)(Ks,{children:[(0,U.jsx)(qs,{children:l?(0,U.jsxs)(Js,{children:[(0,U.jsx)(Ys,{id:`trial-retail-title`,children:`Based on your website, your business is in B2C Retail. Does this look right?`}),(0,U.jsx)(uc,{children:(0,U.jsx)(dc,{src:ve,alt:`Two people smiling while looking at a phone together`})}),(0,U.jsx)(Xs,{children:`We’ll set you up with best-practice workflows for businesses in your industry.`})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(Js,{children:[(0,U.jsx)(Ys,{id:`trial-welcome-title`,children:`Let’s get your Zendesk ready`}),(0,U.jsx)(uc,{children:(0,U.jsx)(dc,{src:ve,alt:`Two people smiling while looking at a phone together`})}),(0,U.jsx)(Xs,{children:`Just add your website and we’ll customize your trial with tickets and info that match what you do.`})]}),(0,U.jsxs)(Zs,{children:[(0,U.jsx)(Qs,{htmlFor:`trial-welcome-url`,children:`Website URL`}),(0,U.jsx)($s,{id:`trial-welcome-url`,type:`url`,placeholder:`https://www.forgeathletics.com`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),c())},disabled:o,autoFocus:!0}),(0,U.jsx)(ec,{type:`button`,disabled:o,children:`Add content manually`})]})]})}),l?(0,U.jsxs)(sc,{children:[(0,U.jsx)(nc,{type:`button`,onClick:t,children:`No, skip retail setup`}),(0,U.jsx)(rc,{type:`button`,onClick:()=>a(`loading`),children:`Yes, that’s correct`})]}):(0,U.jsxs)(tc,{children:[(0,U.jsx)(nc,{type:`button`,onClick:t,disabled:o,children:`Skip`}),(0,U.jsx)(rc,{type:`button`,onClick:c,$loading:o,disabled:o,"aria-label":o?`Looking up your website`:`Next`,children:o?(0,U.jsx)(Oc,{}):`Next`})]})]}),(0,U.jsx)(cc,{children:(0,U.jsx)(lc,{children:(0,U.jsx)(dc,{src:ve,alt:`Two people smiling while looking at a phone together`})})})]})}),document.body)}var Ac={...f,borderRadii:{...f.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function jc(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Mc=s`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,Nc=e.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
`,Pc=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,Fc=e.div`
  display: flex;
`,Ic=e.main`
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
`;function Lc({initialScreen:e=`welcome`}){let[t,n]=(0,I.useState)(0),[r,i]=(0,I.useState)(`admin-center`),[a,o]=(0,I.useState)(!1),[s,c]=ye(e),[l,u]=(0,I.useState)(0),[d,f]=(0,I.useState)(!1),[p,m]=(0,I.useState)(0),[g,y]=(0,I.useState)(null),[b,S]=(0,I.useState)(!0),[w,T]=(0,I.useState)(!1),E=(0,I.useRef)(null),O=(0,I.useRef)(null),k=e=>{i(e),n(0),o(!1)},A=()=>{f(!1),c(`launchpad`),u(e=>e+1)},j=()=>{c(`launchpad`),f(!0)},M=()=>{f(!1)},N=()=>{m(e=>e+1),S(!1),T(!0)};(0,I.useLayoutEffect)(()=>{if(!w)return;T(!1);let e=E.current,t=O.current;if(!e||!t||jc()){f(!1),S(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();y({source:n,target:r}),f(!1)},[w]);let ee=(0,I.useCallback)(()=>{y(null),S(!0)},[]);return(0,U.jsxs)(h,{theme:Ac,children:[(0,U.jsx)(Mc,{}),(0,U.jsxs)(Nc,{children:[(0,U.jsx)(v,{currentProduct:r,onProductChange:k}),(0,U.jsxs)(Pc,{children:[(0,U.jsxs)(Fc,{children:[(0,U.jsx)(_,{currentProduct:r,activeNavItem:t,setActiveNavItem:n,isSubnavExpanded:a,setIsSubnavExpanded:o}),r===`knowledge`&&a&&(0,U.jsx)(x,{}),r===`ai-agents`&&a&&(0,U.jsx)(C,{})]}),(0,U.jsx)(Ic,{children:(()=>{switch(s){case`welcome`:return(0,U.jsx)(kc,{onComplete:j,onSkip:A},l);case`post-trial`:return(0,U.jsx)(Bs,{},l);default:return(0,U.jsx)(ss,{dropInKey:p,topSectionReady:b,firstSlotRef:O,welcomeActive:d},l)}})()})]}),d&&(0,U.jsx)(D,{onClose:M,onComplete:N,cardRef:E,doneCard:os,doneWidth:732}),g&&(0,U.jsx)(ce,{source:g.source,target:g.target,onDone:ee,children:(0,U.jsx)(os,{})})]})]})}export{Or as n,Lc as t};