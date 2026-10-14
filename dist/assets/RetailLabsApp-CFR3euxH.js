import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{$ as t,At as n,B as r,Bt as i,Ft as a,I as o,It as s,J as c,L as l,Lt as u,Mt as d,Nt as f,Ot as p,P as m,Pt as h,St as g,Vt as _,X as v,Y as y,Z as b,_ as x,b as S,bt as C,c as w,ct as T,dt as E,ft as D,g as O,gt as k,ht as A,jt as j,kt as M,l as N,lt as ee,m as te,mt as ne,o as re,p as ie,pt as ae,q as oe,r as se,rt as ce,s as le,t as ue,u as de,ut as fe,v as pe,x as me,y as he,z as ge}from"./LaunchpadMainContent-BKNojq0D.js";import{t as _e}from"./ThemeProvider-FAVmpcBb.js";import{t as ve}from"./check-double-stroke-CBpw_n0M.js";import{t as ye}from"./trial-welcome-hero-BCnuSsLZ.js";import{a as be,i as xe,n as Se,o as Ce,r as we,s as Te,t as Ee}from"./v2-launchpad-illustration-B9im1KaH.js";import{t as De}from"./v5-idle-visual-DkYGowGR.js";import{t as Oe}from"./v5-copilot-visual-hQyFJQPD.js";import{n as ke,t as Ae}from"./v6-ai-glow-open-BvWGDslq.js";var je={top:`bottom`,"top-start":`bottom-left`,"top-end":`bottom-right`,right:`left`,"right-start":`left-top`,"right-end":`left-bottom`,bottom:`top`,"bottom-start":`top-left`,"bottom-end":`top-right`,left:`right`,"left-start":`right-top`,"left-end":`right-bottom`},Me={"bottom-left":`bottom-right`,"bottom-right":`bottom-left`,"top-left":`top-right`,"top-right":`top-left`},Ne=(e,t)=>{let n=je[t];return e.rtl&&(n=Me[n]||n),n},Pe={end:`right`,"end-top":`right-start`,"end-bottom":`right-end`,start:`left`,"start-top":`left-start`,"start-bottom":`left-end`},Fe={left:`right`,"left-start":`right-start`,"left-end":`right-end`,right:`left`,"right-start":`left-start`,"right-end":`left-end`},Ie=(e,t)=>{let n=Pe[e]||e;return t.rtl&&(n=Fe[n]||n),n},Le={top:[`top-start`,`top`,`top-end`],right:[`right-start`,`right`,`right-end`],bottom:[`bottom-start`,`bottom`,`bottom-end`],left:[`left-start`,`left`,`left-end`]},Re={top:`bottom`,right:`left`,bottom:`top`,left:`right`},ze=(e,t,n)=>{if(Array.isArray(n)&&n.length>0)return n.map(e=>Ie(e,t));let r=e.split(`-`)[0],i=[...Le[r]],a=Le[Re[r]];return i.splice(i.indexOf(e),1),[...i,...a]},Be=(e,t,n)=>{let r=Ie(t,e);return[r,ze(r,e,n)]},Ve=(e,t)=>{let n=e.split(`-`)[0];return a([`&`,`::before,&`,`::after{animation:0.3s ease-in-out `,`;}`],t,t,f([`0%,66%{`,`:2px;border:transparent;}`],n))},He=(e,t,n,r)=>{let i=t/-2,o=Math.round((i+n+.3)*100)/100,s=`${i}px`,c=`${o}px`,l=`${t+r}px`,u=r===0?`50%`:`calc(50% + ${r}px)`,d,f;return e.startsWith(`top`)?(f=`rotate(-135deg)`,d=a([`top:`,`;right:`,`;left:`,`;margin-left:`,`;`],c,e===`top-right`&&l,e===`top`?u:e===`top-left`&&l,e===`top`&&s)):e.startsWith(`right`)?(f=`rotate(-45deg)`,d=a([`top:`,`;right:`,`;bottom:`,`;margin-top:`,`;`],e===`right`?u:e===`right-top`&&l,c,e===`right-bottom`&&l,e===`right`&&s)):e.startsWith(`bottom`)?(f=`rotate(45deg)`,d=a([`right:`,`;bottom:`,`;left:`,`;margin-left:`,`;`],e===`bottom-right`&&l,c,e===`bottom`?u:e===`bottom-left`&&l,e===`bottom`&&s)):e.startsWith(`left`)&&(f=`rotate(135deg)`,d=a([`top:`,`;bottom:`,`;left:`,`;margin-top:`,`;`],e===`left`?u:e===`left-top`&&l,l,c,e===`left`&&s)),a([`&::before,&::after{transform:`,`;`,`;}`],f,d)};function Ue(e,t={}){let n=p(t.inset||`0`),r=p(t.size||`6`),i=p(t.shift||`0`),o=r*2/Math.sqrt(2)+2,s=Math.round(o*100)/100,c=`${s}px`;return a([`position:relative;&::before,&::after{position:absolute;border-width:inherit;border-style:inherit;background-color:inherit;width:`,`;height:`,`;content:'';box-sizing:inherit;}&::before{border-color:inherit;clip-path:polygon(100% `,`px,`,`px 100%,100% 100%);}&::after{border-color:transparent;background-clip:content-box;clip-path:polygon(100% `,`px,`,`px 100%,100% 100%);}`,`;`,`;`],c,c,2,2,0,0,He(e,s,n,i),t.animationModifier&&Ve(e,t.animationModifier))}var We=[`top`,`top-start`,`top-end`,`bottom`,`bottom-start`,`bottom-end`,`end`,`end-top`,`end-bottom`,`start`,`start-top`,`start-bottom`],P=e(_(),1),F=e(i(),1),I=e(d());function Ge(e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}var Ke=[`top`,`right`,`bottom`,`left`],qe=[`start`,`end`],Je=Ke.reduce((e,t)=>e.concat(t,t+`-`+qe[0],t+`-`+qe[1]),[]),Ye=Math.min,Xe=Math.max,Ze=Math.round,Qe=Math.floor,L=e=>({x:e,y:e}),$e={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function et(e,t){return typeof e==`function`?e(t):e}function tt(e){return e.split(`-`)[0]}function R(e){return e.split(`-`)[1]}function nt(e){return e===`x`?`y`:`x`}function rt(e){return e===`y`?`height`:`width`}function it(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function at(e){return nt(it(e))}function ot(e,t,n){n===void 0&&(n=!1);let r=R(e),i=at(e),a=rt(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=ht(o)),[o,ht(o)]}function st(e){let t=ht(e);return[ct(e),t,ct(t)]}function ct(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}var lt=[`left`,`right`],ut=[`right`,`left`],dt=[`top`,`bottom`],ft=[`bottom`,`top`];function pt(e,t,n){switch(e){case`top`:case`bottom`:return n?t?ut:lt:t?lt:ut;case`left`:case`right`:return t?dt:ft;default:return[]}}function mt(e,t,n,r){let i=R(e),a=pt(tt(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(ct)))),a}function ht(e){let t=tt(e);return $e[t]+e.slice(t.length)}function gt(e){return{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}function _t(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:gt(e)}function vt(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function yt(e,t,n){let{reference:r,floating:i}=e,a=it(t),o=at(t),s=rt(o),c=tt(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}let m=R(t);return m&&(p[o]+=f*(m===`end`?1:-1)*(n&&l?-1:1)),p}async function bt(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=et(t,e),p=_t(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=vt(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=vt(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var xt=50,St=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:bt},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=yt(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<xt&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=yt(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}};function Ct(e,t,n){return(e?[...n.filter(t=>R(t)===e),...n.filter(t=>R(t)!==e)]:n.filter(e=>tt(e)===e)).filter(n=>!e||R(n)===e||(t?ct(n)!==n:!1))}var wt=function(e){return e===void 0&&(e={}),{name:`autoPlacement`,options:e,async fn(t){let{rects:n,middlewareData:r,placement:i,platform:a,elements:o}=t,{crossAxis:s=!1,alignment:c,allowedPlacements:l=Je,autoAlignment:u=!0,...d}=et(e,t),f=c!==void 0||l===Je?Ct(c||null,u,l):l,p=r.autoPlacement?.index||0,m=f[p];if(m==null)return{};if(i!==m)return{reset:{placement:f[0]}};let h=await a.detectOverflow(t,d),g=ot(m,n,await(a.isRTL==null?void 0:a.isRTL(o.floating))),_=[h[tt(m)],h[g[0]],h[g[1]]],v=[...r.autoPlacement?.overflows||[],{placement:m,overflows:_}],y=f[p+1];if(y)return{data:{index:p+1,overflows:v},reset:{placement:y}};let b=v.map(e=>{let t=R(e.placement);return[e.placement,t&&s?e.overflows.slice(0,2).reduce((e,t)=>e+t,0):e.overflows[0],e.overflows]}).sort((e,t)=>e[1]-t[1]),x=b.filter(e=>e[2].slice(0,R(e[0])?2:3).every(e=>e<=0))[0]?.[0]||b[0][0];return x===i?{}:{data:{index:p+1,overflows:v},reset:{placement:x}}}}},Tt=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=et(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=tt(r),_=it(o),v=tt(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[ht(o)]:st(o)),x=p!==`none`;!d&&x&&b.push(...mt(o,m,p,y));let S=[o,...b],C=await s.detectOverflow(t,h),w=[],T=i.flip?.overflows||[];if(l&&w.push(C[g]),u){let e=ot(r,a,y);w.push(C[e[0]],C[e[1]])}if(T=[...T,{placement:r,overflows:w}],!w.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=S[e];if(t&&(!(u===`alignment`&&_!==it(t))||T.every(e=>it(e.placement)!==_||e.overflows[0]>0)))return{data:{index:e,overflows:T},reset:{placement:t}};let n=T.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=T.filter(e=>{if(x){let t=it(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o;break}if(r!==n)return{reset:{placement:n}}}return{}}}};function Et(){return typeof window<`u`}function Dt(e){return Ot(e)?(e.nodeName||``).toLowerCase():`#document`}function z(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function B(e){return((Ot(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function Ot(e){return Et()?e instanceof Node||e instanceof z(e).Node:!1}function V(e){return Et()?e instanceof Element||e instanceof z(e).Element:!1}function H(e){return Et()?e instanceof HTMLElement||e instanceof z(e).HTMLElement:!1}function kt(e){return!Et()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof z(e).ShadowRoot}function At(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=U(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function jt(e){return/^(table|td|th)$/.test(Dt(e))}function Mt(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}var Nt=/transform|translate|scale|rotate|perspective|filter/,Pt=/paint|layout|strict|content/,Ft=e=>!!e&&e!==`none`,It;function Lt(e){let t=V(e)?U(e):e;return Ft(t.transform)||Ft(t.translate)||Ft(t.scale)||Ft(t.rotate)||Ft(t.perspective)||!zt()&&(Ft(t.backdropFilter)||Ft(t.filter))||Nt.test(t.willChange||``)||Pt.test(t.contain||``)}function Rt(e){let t=Ht(e);for(;H(t)&&!Bt(t);){if(Lt(t))return t;if(Mt(t))return null;t=Ht(t)}return null}function zt(){return It??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`),It}function Bt(e){return/^(html|body|#document)$/.test(Dt(e))}function U(e){return z(e).getComputedStyle(e)}function Vt(e){return V(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ht(e){if(Dt(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||kt(e)&&e.host||B(e);return kt(t)?t.host:t}function Ut(e){let t=Ht(e);return Bt(t)?(e.ownerDocument||e).body:H(t)&&At(t)?t:Ut(t)}function Wt(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=Ut(e),i=r===e.ownerDocument?.body,a=z(r);if(i){let e=Gt(a);return t.concat(a,a.visualViewport||[],At(r)?r:[],e&&n?Wt(e):[])}else return t.concat(r,Wt(r,[],n))}function Gt(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Kt(e){let t=U(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=H(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=Ze(n)!==a||Ze(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function qt(e){return V(e)?e:e.contextElement}function Jt(e){let t=qt(e);if(!H(t))return L(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=Kt(t),o=(a?Ze(n.width):n.width)/r,s=(a?Ze(n.height):n.height)/i;return(!o||!Number.isFinite(o))&&(o=1),(!s||!Number.isFinite(s))&&(s=1),{x:o,y:s}}var Yt=L(0);function Xt(e){let t=z(e);return!zt()||!t.visualViewport?Yt:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Zt(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===z(e)}function Qt(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=qt(e),o=L(1);t&&(r?V(r)&&(o=Jt(r)):o=Jt(e));let s=Zt(a,n,r)?Xt(a):L(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a&&r){let e=z(a),t=V(r)?z(r):r,n=e,i=Gt(n);for(;i&&t!==n;){let e=Jt(i),t=i.getBoundingClientRect(),r=U(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=z(i),i=Gt(n)}}return vt({width:u,height:d,x:c,y:l})}function $t(e,t){let n=Vt(e).scrollLeft;return t?t.left+n:Qt(B(e)).left+n}function en(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-$t(e,n),y:n.top+t.scrollTop}}function tn(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=B(r),s=t?Mt(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=L(1),u=L(0),d=H(r);if((d||!a)&&((Dt(r)!==`body`||At(o))&&(c=Vt(r)),d)){let e=Qt(r);l=Jt(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?en(o,c):L(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}}function nn(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function rn(e){let t=Vt(e),n=e.ownerDocument.body,r=Xe(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=Xe(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+$t(e),o=-t.scrollTop;return U(n).direction===`rtl`&&(a+=Xe(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}var an=25;function on(e,t,n){n===void 0&&(n=`viewport`);let r=n===`layoutViewport`,i=z(e),a=B(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,l=0,u=0;if(o){let e=!zt()||t===`fixed`;r?e||(l=-o.offsetLeft,u=-o.offsetTop):(s=o.width,c=o.height,e&&(l=o.offsetLeft,u=o.offsetTop))}if($t(a)<=0){let e=a.ownerDocument,t=e.body,n=getComputedStyle(t),r=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,i=Math.abs(a.clientWidth-t.clientWidth-r),o=getComputedStyle(a).scrollbarGutter===`stable both-edges`?i/2:i;o<=an&&(s-=o)}return{width:s,height:c,x:l,y:u}}function sn(e,t){let n=Qt(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=Jt(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function cn(e,t,n){let r;if(t===`viewport`||t===`layoutViewport`)r=on(e,n,t);else if(t===`document`)r=rn(B(e));else if(V(t))r=sn(t,n);else{let n=Xt(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return vt(r)}function ln(e,t){let n=t.get(e);if(n)return n;let r=Wt(e,[],!1).filter(e=>V(e)&&Dt(e)!==`body`),i=null,a=U(e).position===`fixed`,o=a?Ht(e):e;for(;V(o)&&!Bt(o);){let e=U(o),t=Lt(o),n=i?i.position:a?`fixed`:``;!t&&(n===`fixed`||n===`absolute`&&e.position===`static`)?r=r.filter(e=>e!==o):i=e,o=Ht(o)}return t.set(e,r),r}function un(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?Mt(t)?[]:ln(t,this._c):[].concat(n),r],o=cn(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=cn(t,a[e],i);s=Xe(n.top,s),c=Ye(n.right,c),l=Ye(n.bottom,l),u=Xe(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}}function dn(e){let{width:t,height:n}=Kt(e);return{width:t,height:n}}function fn(e,t,n){let r=H(t),i=B(t),a=n===`fixed`,o=Qt(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=L(0);if((r||!a)&&((Dt(t)!==`body`||At(i))&&(s=Vt(t)),r)){let e=Qt(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}!r&&i&&(c.x=$t(i));let l=i&&!r&&!a?en(i,s):L(0);return{x:o.left+s.scrollLeft-c.x-l.x,y:o.top+s.scrollTop-c.y-l.y,width:o.width,height:o.height}}function pn(e){return U(e).position===`static`}function mn(e,t){if(!H(e)||U(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return B(e)===n&&(n=n.ownerDocument.body),n}function hn(e,t){let n=z(e);if(Mt(e))return n;if(!H(e)){let t=Ht(e);for(;t&&!Bt(t);){if(V(t)&&!pn(t))return t;t=Ht(t)}return n}let r=mn(e,t);for(;r&&jt(r)&&pn(r);)r=mn(r,t);return r&&Bt(r)&&pn(r)&&!Lt(r)?n:r||Rt(e)||n}var gn=async function(e){let t=this.getOffsetParent||hn,n=this.getDimensions,r=await n(e.floating);return{reference:fn(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function _n(e){return U(e).direction===`rtl`}var vn={convertOffsetParentRelativeRectToViewportRelativeRect:tn,getDocumentElement:B,getClippingRect:un,getOffsetParent:hn,getElementRects:gn,getClientRects:nn,getDimensions:dn,getScale:Jt,isElement:V,isRTL:_n};function yn(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function bn(e,t,n){let r=null,i,a=B(e);function o(){var e;clearTimeout(i),(e=r)==null||e.disconnect(),r=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(n||t(),!f||!p)return;let m=Qe(d),h=Qe(a.clientWidth-(u+f)),g=Qe(a.clientHeight-(d+p)),_=Qe(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:Xe(0,Ye(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(!yn(l,e.getBoundingClientRect()))return s();if(n!==c){if(!y)return s();n?s(!1,n):i=setTimeout(()=>{s(!1,1e-7)},1e3)}y=!1}try{r=new IntersectionObserver(b,{...v,root:a.ownerDocument})}catch{r=new IntersectionObserver(b,v)}r.observe(e)}let c=z(e),l=()=>s(n);return c.addEventListener(`resize`,l),s(!0),()=>{c.removeEventListener(`resize`,l),o()}}function xn(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=qt(e),u=i||a?[...l?Wt(l):[],...t?Wt(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n),a&&e.addEventListener(`resize`,n)});let d=l&&s?bn(l,n,a):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?Qt(e):null;c&&g();function g(){let t=Qt(e);h&&!yn(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}var Sn=wt,Cn=Tt,wn=(e,t,n)=>{let r=new Map,i=n??{},a={...vn,...i.platform,_c:r};return St(e,t,{...i,platform:a})},Tn=typeof document<`u`?P.useLayoutEffect:function(){};function En(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e==`function`&&e.toString()===t.toString())return!0;let n,r,i;if(e&&t&&typeof e==`object`){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(r=n;r--!==0;)if(!En(e[r],t[r]))return!1;return!0}if(i=Object.keys(e),n=i.length,n!==Object.keys(t).length)return!1;for(r=n;r--!==0;)if(!{}.hasOwnProperty.call(t,i[r]))return!1;for(r=n;r--!==0;){let n=i[r];if(!(n===`_owner`&&e.$$typeof)&&!En(e[n],t[n]))return!1}return!0}return e!==e&&t!==t}function Dn(e){return typeof window>`u`?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function On(e,t){let n=Dn(e);return Math.round(t*n)/n}function kn(e){let t=P.useRef(e);return Tn(()=>{t.current=e}),t}function An(e){e===void 0&&(e={});let{placement:t=`bottom`,strategy:n=`absolute`,middleware:r=[],platform:i,elements:{reference:a,floating:o}={},transform:s=!0,whileElementsMounted:c,open:l}=e,[u,d]=P.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[f,p]=P.useState(r);En(f,r)||p(r);let[m,h]=P.useState(null),[g,_]=P.useState(null),v=P.useCallback(e=>{e!==S.current&&(S.current=e,h(e))},[]),y=P.useCallback(e=>{e!==C.current&&(C.current=e,_(e))},[]),b=a||m,x=o||g,S=P.useRef(null),C=P.useRef(null),w=P.useRef(u),T=c!=null,E=kn(c),D=kn(i),O=kn(l),k=P.useCallback(()=>{if(!S.current||!C.current)return;let e={placement:t,strategy:n,middleware:f};D.current&&(e.platform=D.current),wn(S.current,C.current,e).then(e=>{let t={...e,isPositioned:O.current!==!1};A.current&&!En(w.current,t)&&(w.current=t,F.flushSync(()=>{d(t)}))})},[f,t,n,D,O]);Tn(()=>{l===!1&&w.current.isPositioned&&(w.current.isPositioned=!1,d(e=>({...e,isPositioned:!1})))},[l]);let A=P.useRef(!1);Tn(()=>(A.current=!0,()=>{A.current=!1}),[]),Tn(()=>{if(b&&(S.current=b),x&&(C.current=x),b&&x){if(E.current)return E.current(b,x,k);k()}},[b,x,k,E,T]);let j=P.useMemo(()=>({reference:S,floating:C,setReference:v,setFloating:y}),[v,y]),M=P.useMemo(()=>({reference:b,floating:x}),[b,x]),N=P.useMemo(()=>{let e={position:n,left:0,top:0};if(!M.floating)return e;let t=On(M.floating,u.x),r=On(M.floating,u.y);return s?{...e,transform:`translate(`+t+`px, `+r+`px)`,...Dn(M.floating)>=1.5&&{willChange:`transform`}}:{position:n,left:t,top:r}},[n,s,M.floating,u.x,u.y]);return P.useMemo(()=>({...u,update:k,refs:j,elements:M,floatingStyles:N}),[u,k,j,M,N])}var jn=(e,t)=>{let n=Cn(e);return{name:n.name,fn:n.fn,options:[e,t]}},Mn=(e,t)=>{let n=Sn(e);return{name:n.name,fn:n.fn,options:[e,t]}},Nn=s.p.attrs({"data-garden-id":`tooltip.paragraph`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledParagraph`,componentId:`sc-wuqkfc-0`})([`margin:0;`,`;`],M),Pn=s.strong.attrs({"data-garden-id":`tooltip.title`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledTitle`,componentId:`sc-vnjcvz-0`})([`display:none;margin:0;font-weight:`,`;`,`;`],e=>e.theme.fontWeights.semibold,M),Fn=s.div.attrs({"data-garden-id":`tooltip.tooltip`,"data-garden-version":`9.16.1`}).withConfig({displayName:`StyledTooltip`,componentId:`sc-gzzjq4-0`})([`display:inline-block;border:`,`;box-sizing:border-box;direction:`,`;text-align:`,`;font-weight:`,`;`,`;&[aria-hidden='true']{display:none;}`,`;`,`;`],e=>e.theme.borders.sm,e=>e.theme.rtl&&`rtl`,e=>e.theme.rtl?`right`:`left`,e=>e.theme.fontWeights.regular,({theme:e,$hasArrow:t,$placement:n,$size:r})=>{let i=`${e.space.base*1.5}px`,o=e.borderRadii.sm,s=`0 1em`,c,l,u=`nowrap`,d=C(e.space.base*5,e.fontSizes.sm),f=e.fontSizes.sm,p,m,h;r!==`small`&&(o=e.borderRadii.md,l=`break-word`,u=`normal`,h=`break-word`),r===`extra-large`?(s=`${e.space.base*10}px`,c=`460px`,d=C(e.space.base*5,e.fontSizes.md),m=`${e.space.base*2.5}px`):r===`large`?(s=`${e.space.base*5}px`,c=`270px`,d=C(e.space.base*5,e.fontSizes.md),m=`${e.space.base*2}px`):r===`medium`&&(s=`1em`,c=`140px`,d=C(e.space.base*4,e.fontSizes.sm)),(r===`extra-large`||r===`large`)&&(f=e.fontSizes.md,p=`block`);let g,_;return t&&(r===`small`?(g=i,_=[`left-start`,`left-end`,`right-start`,`right-end`].includes(n)?`-${e.borderRadii.md}px`:`0`):r===`medium`?g=i:r===`large`?(i=`${e.space.base*2}px`,g=i):r===`extra-large`&&(i=`${e.space.base*3}px`,g=`${e.space.base*2.5}px`)),a([`margin:`,`;border-radius:`,`;padding:`,`;max-width:`,`;line-height:`,`;word-wrap:`,`;white-space:`,`;font-size:`,`;overflow-wrap:`,`;`,`;`,`{margin-top:`,`;}`,`{display:`,`;}`],i,o,s,c,d,h,u,f,l,t&&Ue(Ne(e,n),{size:g,shift:_}),Nn,m,Pn,p)},({theme:e,$type:t})=>{let n,r,i,o,s;return t===`light`?(i=g({theme:e,variable:`background.raised`}),n=g({theme:e,variable:`border.default`}),r=e.shadows.lg(`${e.space.base*(e.colors.base===`dark`?4:5)}px`,`${e.space.base*(e.colors.base===`dark`?6:7)}px`,g({variable:`shadow.medium`,theme:e})),o=g({theme:e,variable:`foreground.subtle`}),s=g({theme:e,variable:`foreground.default`})):(i=g({theme:e,hue:`neutralHue`,light:{shade:900},dark:{shade:700}}),n=i,r=e.shadows.lg(`${e.space.base}px`,`${e.space.base*2}px`,g({variable:`shadow.small`,theme:e})),o=g({theme:e,hue:`white`})),a([`border-color:`,`;box-shadow:`,`;background-color:`,`;color:`,`;`,`{color:`,`;}`],n,r,i,o,Pn,s)},M),In=s.div.withConfig({displayName:`StyledTooltipWrapper`,componentId:`sc-1b7q9q6-0`})([`position:absolute;top:0;left:0;transition:opacity 10ms;opacity:1;z-index:`,`;&[aria-hidden='true']{visibility:hidden;opacity:0;}`],e=>e.$zIndex),Ln=(0,P.forwardRef)((e,t)=>P.createElement(Nn,Object.assign({ref:t},e)));Ln.displayName=`Tooltip.Paragraph`;var Rn=(0,P.forwardRef)((e,t)=>P.createElement(Pn,Object.assign({ref:t},e)));Rn.displayName=`Tooltip.Title`;var zn=({delayMilliseconds:e=500,id:t,isLabel:n,isVisible:r,triggerRef:i})=>{let a=v(t),[o,s]=(0,P.useState)(r),l=(0,P.useRef)(!1),u=(0,P.useRef)(),d=(0,P.useRef)(),f=(0,P.useRef)(!1),p=(0,P.useCallback)((t=e)=>{if(f.current)return;clearTimeout(d.current);let n=setTimeout(()=>{l.current&&!f.current&&s(!0)},t);u.current=Number(n)},[e]),m=(0,P.useCallback)((t=e)=>{clearTimeout(u.current);let n=setTimeout(()=>{l.current&&s(!1)},t);d.current=Number(n)},[e]);(0,P.useEffect)(()=>(l.current=!0,()=>{l.current=!1}),[]),(0,P.useEffect)(()=>()=>{clearTimeout(u.current),clearTimeout(d.current)},[d,u]),(0,P.useEffect)(()=>{let e=i?.current?.getAttribute(`aria-haspopup`)===`true`?i.current:null,t=()=>{let t=e?.getAttribute(`aria-expanded`)===`true`;e&&t&&s(!1),f.current=t},n=new MutationObserver(t);return e&&n.observe(e,{attributes:!0,attributeFilter:[`aria-expanded`]}),t(),()=>n.disconnect()},[i]);let h=(0,P.useCallback)(({tabIndex:e=0,onMouseEnter:t,onMouseLeave:r,onFocus:s,onBlur:l,onKeyDown:u,...d}={})=>({tabIndex:e,onMouseEnter:c(t,()=>p()),onMouseLeave:c(r,()=>m()),onFocus:c(s,e=>{e.currentTarget.matches(`:focus-visible`)&&p()}),onBlur:c(l,()=>m(0)),onKeyDown:c(u,e=>{e.key===oe.ESCAPE&&o&&m(0)}),[n?`aria-labelledby`:`aria-describedby`]:a,"data-garden-container-id":`containers.tooltip`,"data-garden-container-version":`2.2.2`,ref:i,...d}),[a,n,m,p,i,o]),g=(0,P.useCallback)(({role:e=`tooltip`,onMouseEnter:t,onMouseLeave:n,...r}={})=>({role:e,onMouseEnter:c(t,()=>p()),onMouseLeave:c(n,()=>m()),"aria-hidden":!o,id:a,...r}),[a,m,p,o]);return(0,P.useMemo)(()=>({isVisible:o,getTooltipProps:g,getTriggerProps:h,openTooltip:p,closeTooltip:m}),[m,g,h,p,o])},Bn=e=>{let{children:t,render:n=t,...r}=e;return P.createElement(P.Fragment,null,n(zn(r)))};Bn.defaultProps={delayMilliseconds:500},Bn.propTypes={children:I.default.func,render:I.default.func,delayMilliseconds:I.default.number,id:I.default.string,isLabel:I.default.bool,isVisible:I.default.bool,triggerRef:I.default.any.isRequired};var Vn=[`auto`,...We],Hn=[`small`,`medium`,`large`,`extra-large`],Un=[`light`,`dark`],Wn=(e,t)=>{let n=e;return n===void 0&&(n=t===`dark`?`small`:`large`),n},Gn=({id:e,delayMS:t=500,isLabel:r,isInitialVisible:i,content:a,refKey:o=`ref`,placement:s=`top`,fallbackPlacements:l,children:d,hasArrow:f=!0,size:p,type:m=`dark`,appendToNode:h,zIndex:g,isVisible:_,onFocus:v,onBlur:b,...x})=>{let S=(0,P.useContext)(u)||n,C=(0,P.useRef)(null),w=(0,P.useRef)(null),{isVisible:T,getTooltipProps:E,getTriggerProps:D,openTooltip:O,closeTooltip:k}=zn({id:e,delayMilliseconds:t,isVisible:i,isLabel:r,triggerRef:C}),A=y(_,T),[j,M]=Be(S,s===`auto`?`top`:s,l),{refs:N,placement:ee,update:te,floatingStyles:{transform:ne}}=An({platform:{...vn,isRTL:()=>S.rtl},elements:{reference:C?.current,floating:w?.current},placement:j,middleware:s===`auto`?[Mn()]:[jn({fallbackPlacements:M})]});(0,P.useEffect)(()=>{let e;return A&&N.reference.current&&N.floating.current&&(e=xn(N.reference.current,N.floating.current,te,{elementResize:typeof ResizeObserver==`function`})),()=>e&&e()},[A,N.reference,N.floating,te]);let re=P.Children.only(d),ie=P.createElement(In,{ref:w,style:{transform:ne},$zIndex:g,"aria-hidden":!A},P.createElement(Fn,Object.assign({$hasArrow:f,$placement:ee,$size:Wn(p,m),$type:m},E({"aria-hidden":!A,onBlur:c(b,()=>k(0)),onFocus:c(v,O),...x})),a));return P.createElement(P.Fragment,null,(0,P.cloneElement)(re,D({...re.props,[o]:Ge([C,re.ref?re.ref:null])})),h?(0,F.createPortal)(ie,h):ie)};Gn.displayName=`Tooltip`,Gn.propTypes={appendToNode:I.default.any,hasArrow:I.default.bool,delayMS:I.default.number,id:I.default.string,content:I.default.node.isRequired,placement:I.default.oneOf(Vn),fallbackPlacements:I.default.arrayOf(I.default.oneOf(Vn.filter(e=>e!==`auto`))),size:I.default.oneOf(Hn),type:I.default.oneOf(Un),zIndex:I.default.oneOfType([I.default.number,I.default.string]),isInitialVisible:I.default.bool,isLabel:I.default.bool,refKey:I.default.string};var Kn=Gn;Kn.Paragraph=Ln,Kn.Title=Rn;var W=k(),qn=(0,P.forwardRef)(({title:e,titleId:t,...n},r)=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,W.jsx)(`title`,{id:t,children:e}):null,(0,W.jsxs)(`g`,{fill:`currentColor`,children:[(0,W.jsx)(`rect`,{width:7,height:7,rx:1,ry:1}),(0,W.jsx)(`rect`,{width:7,height:7,y:9,rx:1,ry:1}),(0,W.jsx)(`rect`,{width:7,height:7,x:9,rx:1,ry:1}),(0,W.jsx)(`rect`,{width:7,height:7,x:9,y:9,rx:1,ry:1})]})]})),Jn=(0,P.forwardRef)(({title:e,titleId:t,...n},r)=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,W.jsx)(`title`,{id:t,children:e}):null,(0,W.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M6.5 2.5V1c0-.3.2-.5.5-.5h2c.3 0 .5.2.5.5v1.5M3 2.5h10m-6.5 11v-8m3 8v-8m-6-1V15c0 .3.2.5.5.5h8c.3 0 .5-.2.5-.5V4.5`})]})),Yn=(0,P.forwardRef)(({title:e,titleId:t,...n},r)=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,W.jsx)(`title`,{id:t,children:e}):null,(0,W.jsx)(`path`,{fill:`currentColor`,d:`M5.5 13a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm8 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-8 .9a.6.6 0 100 1.2.6.6 0 000-1.2zm8 0a.6.6 0 100 1.2.6.6 0 000-1.2zM15 2a1 1 0 01.965 1.262l-.037.11-2 5a1 1 0 01-.807.62L13 9H6c-.053 0-.105-.004-.156-.012L5.04 11h9.46a.5.5 0 01.09.992L14.5 12H5.039a1 1 0 01-.969-1.25l.04-.121.853-2.135L2.152.999.5 1A.5.5 0 01.008.59L0 .5A.5.5 0 01.41.008L.5 0h2a.5.5 0 01.43.245l.038.08L3.597 2H15zm0 1H4l2 5h7l2-5z`})]})),Xn=j,G={titleFg:`#2f3941`,emphasis:`#2f3130`,primary:`#406cc4`,cardBorder:`#d8dcde`,buttonBorder:`#999b97`,blueBg:`#f3f6fb`,agentBubbleFg:`#16140c`,agentAvatarBg:`#16140c`,agentLabelFg:`rgba(0, 0, 0, 0.65)`,inputFocusBorder:`#1f73b7`,inputPlaceholderFg:`#68737d`,questionBorder:`#c2c8cc`},Zn={title:`See it handle a return`,subtitle:`Try asking it about a return, a refund, or an exchange.`,questions:[`Where is my refund?`,`Why is my refund smaller than my order total?`]},Qn=f`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,$n=f`
  from { opacity: 0; transform: translateY(10px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,er=f`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`,tr=s.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 544px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  background: ${G.blueBg};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${Qn} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,nr=s.button`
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
  color: ${Xn.grey[600]};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,rr=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 32px;
  background: ${G.blueBg};
  border-bottom: 1px solid ${G.cardBorder};
`,ir=s.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${G.titleFg};
`,ar=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${G.titleFg};
`,or=s.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 20px;
  min-height: 380px;
  padding: 32px;
  overflow-y: auto;
`,sr=s.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  align-self: flex-start;
  max-width: min(320px, 100%);
  animation: ${$n} 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,cr=s.div`
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${G.agentAvatarBg};

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${Xn.white};
    transform: translateY(-50%);
  }

  &::before {
    left: 13px;
  }

  &::after {
    right: 13px;
  }
`,lr=s.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,ur=s.span`
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${G.agentLabelFg};
`,dr=s.div`
  padding: 10px 12px;
  border-radius: 20px;
  background: ${Xn.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${G.agentBubbleFg};
`,fr=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: auto;
`,pr=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  max-width: 100%;
  padding: 6px 16px;
  border: 1px solid ${G.questionBorder};
  border-radius: 99px;
  background: transparent;
  color: ${G.titleFg};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-style: italic;
  letter-spacing: -0.154px;
  cursor: pointer;
  animation: ${er} 0.36s ease-out both;
  animation-delay: ${({$index:e})=>320+e*90}ms;

  &:hover {
    background: rgba(47, 49, 48, 0.05);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,mr=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,hr=s.div`
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  align-items: center;
  padding: 12px 24px;
  border: 2px solid ${G.inputFocusBorder};
  border-radius: 30px;
  background: ${Xn.white};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${G.inputPlaceholderFg};
`,gr=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 48px;
  padding: 14px 20px;
  border: none;
  border-radius: 99px;
  background: ${G.emphasis};
  color: ${Xn.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
`,_r=s.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px;
  background: ${G.blueBg};
`,vr=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,yr=s.button`
  border: none;
  background: transparent;
  color: ${G.primary};
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`,br=s.button`
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${G.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,xr=s.button`
  height: 32px;
  padding: 0 12px;
  border: 1px solid ${G.buttonBorder};
  border-radius: 99px;
  background: ${Xn.white};
  color: ${G.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`;function Sr({test:e=Zn,onClose:t,onDoneForNow:n,onBackToWorkflow:r,onBuildNextWorkflow:i}){return(0,W.jsxs)(tr,{role:`dialog`,"aria-labelledby":`retail-test-agent-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,W.jsx)(nr,{type:`button`,onClick:t,"aria-label":`Close`,children:(0,W.jsx)(ge,{})}),(0,W.jsxs)(rr,{children:[(0,W.jsx)(ir,{id:`retail-test-agent-title`,children:e.title}),(0,W.jsx)(ar,{children:e.subtitle})]}),(0,W.jsxs)(or,{children:[(0,W.jsxs)(sr,{children:[(0,W.jsx)(cr,{"aria-hidden":`true`}),(0,W.jsxs)(lr,{children:[(0,W.jsx)(ur,{children:`AI agent`}),(0,W.jsx)(dr,{children:`Hi there. Got a question? I’m here to help.`})]})]}),(0,W.jsx)(fr,{children:e.questions.map((e,t)=>(0,W.jsx)(pr,{type:`button`,$index:t,children:e},e))}),(0,W.jsxs)(mr,{children:[(0,W.jsx)(hr,{children:`Ask AI agent a question`}),(0,W.jsx)(gr,{type:`button`,children:`Send`})]})]}),(0,W.jsxs)(_r,{children:[(0,W.jsx)(yr,{type:`button`,onClick:n||t,children:`I’m done for now`}),(0,W.jsxs)(vr,{children:[(0,W.jsx)(br,{type:`button`,onClick:r,children:`Back`}),(0,W.jsx)(xr,{type:`button`,onClick:i,children:`Add more retail skills`})]})]})]})}var Cr=1;function wr(e){Cr=e}function Tr(e){return Math.round(e*Cr)}var K=j,q={titleFg:`#2f3941`,bodyFg:`#68737d`,emphasis:`#2f3130`,primary:`#406cc4`,subtleBorder:`#eae9e8`,cardBorder:`#d8dcde`,headerBg:`#f7f7f7`,iconBg:`#e9ebed`,purpleBg:`#eee7f3`,tagBg:`#8d59b1`,success:`#4b7d04`,blueCard:`#edf7ff`,blueBorder:`#cce0f1`,dropBorder:`#8b8e89`,disabledFg:`#8b8e89`,disabledBg:`rgba(100, 104, 100, 0.08)`},Er=[{id:`returns`,title:`Returns, refunds, and exchanges`,preview:[{heading:`Eligibility & calculation`,steps:[{text:`Check return eligibility using store policies and item status. Show the customer financial outcomes after returns or exchanges.`},{enhanced:!0,addon:`revenue`,text:`If the customer would rather cancel than return, check whether the order can still be canceled and offer that first.`}]},{heading:`Exchanges`,steps:[{text:`Identify replacement items, verify availability, and calculate price or shipping differences.`,documentEnhanced:!0},{enhanced:!0,addon:`revenue`,text:`Offer an exchange or store credit before issuing a refund to the original payment method.`}]},{heading:`Refunds`,steps:[{text:`Confirm the refund destination, like store credit or original payment. Share deadlines, labels, and drop-off steps.`}]},{heading:`Replacement & escalation`,steps:[{enhanced:!0,addon:`photo-analysis`,text:`For damaged item claims, ask the customer for a photo and verify the damage before approving a replacement.`},{text:`Ship free replacements when appropriate. Create replacement orders, confirm shipping addresses, or escalate.`},{enhanced:!0,addon:`recurring-issues`,text:`Log the issue against the product and flag it when the same complaint keeps coming up.`}]},{heading:`Refund status`,steps:[{text:`Check whether the return shipped or arrived and if the refund is on time. Share the refund date and escalate overdue refunds.`}]}]},{id:`orders`,title:`Shopping assistant`,stepTitle:`Order management`,description:`Let your AI agent cancel orders and update addresses or items. Start with the standard process and build on it with your own policies.`,doc:`updated-policy.docx`,hideArchive:!0,addOns:[{id:`revenue`,title:`Revenue protection`,description:`Add how it handles customers who want to cancel an order.`},{id:`fraud`,title:`Fraud identification`,description:`Add checks for orders a customer doesn’t recognize.`},{id:`recurring-issues`,title:`Recurring issues workflow`,description:`Add tracking for recurring complaints about the same product.`}],test:{title:`See it handle order changes`,subtitle:`Try asking it about changing or canceling an order.`,questions:[`Why was my order canceled?`,`Can I remove something from my order?`]},preview:[{heading:`Cancellation requests`,steps:[{enhanced:!0,addon:`revenue`,text:`Before canceling, offer to swap the item, change the size, or move the delivery date.`},{text:`Record reason and check order status. Cancel, void shipping labels, and refund, or explain the refund process.`}]},{heading:`Unrecognized orders`,steps:[{text:`Investigate unrecognized orders and payment status. Initiate a return and refund if appropriate.`},{enhanced:!0,addon:`fraud`,text:`Compare the order with the customer’s account, address, and payment history, and flag anything suspicious for review.`}]},{heading:`Canceled order inquiries`,steps:[{text:`Identify cancellation reasons and provide next steps when customers ask why an order was canceled.`}]},{heading:`Address & item changes`,steps:[{text:`Validate addresses, adjust taxes, and process payment/refunds. Match requested item changes against catalog.`},{enhanced:!0,addon:`recurring-issues`,text:`Log item swaps against the product and flag it when the same complaint keeps coming up.`}]}]},{id:`tracking`,title:`Order tracking and status`},{id:`fulfillment`,title:`Fulfillment and delivery issues`},{id:`billing`,title:`Billing and payments`},{id:`promos`,title:`Promotions and discounts`},{id:`technical`,title:`Software and technical support`},{id:`account`,title:`Account management`}],Dr=`Let your AI agent check eligibility, process exchanges, and track refunds. Start with the standard process and build on it with your own policies.`,Or=[{id:`revenue`,title:`Revenue protection`,description:`Add how it handles customers who want to cancel instead of return.`},{id:`photo-analysis`,title:`Damaged product photo analysis`,description:`Add photo verification for damaged item claims.`},{id:`recurring-issues`,title:`Recurring issues workflow`,description:`Add tracking for recurring complaints about the same product.`}],kr=`Refunds_SOP.docx`,Ar=6e4,jr=1e4,Mr=f`
  from { opacity: 0; }
  to { opacity: 1; }
`,Nr=f`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Pr=s.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  animation: ${Mr} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Fr=s.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 987px;
  max-width: calc(100vw - 48px);
  height: 708px;
  max-height: calc(100vh - 48px);
  background: ${K.white};
  border-radius: 8px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${Nr} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (max-width: 860px) {
    height: auto;
    max-height: calc(100vh - 32px);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Ir=s.div`
  display: flex;
  flex: 1;
  min-height: 0;

  @media (max-width: 860px) {
    flex-direction: column;
    overflow-y: auto;
  }
`,Lr=s.div`
  display: flex;
  flex-direction: column;
  flex: 0 0 457px;
  min-width: 0;
  background: ${K.white};

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,Rr=s.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 40px 40px 24px;
`,zr=s.p`
  margin: 0 0 12px;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${q.titleFg};
`,Br=s.h2`
  margin: 0 0 12px;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${q.titleFg};
`,Vr=s.p`
  margin: 0 0 20px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${q.titleFg};
`,Hr=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Ur=s.button`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 12px 12px 12px 20px;
  border: ${({$selected:e})=>e?`2px solid ${q.primary}`:`1px solid ${q.subtleBorder}`};
  border-radius: 8px;
  background: ${K.white};
  text-align: left;
  cursor: pointer;
`,Wr=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${({$added:e})=>e?`#d9ecfc`:q.iconBg};
  color: ${q.emphasis};
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;
  }
`,Gr=s.span`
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
`,Kr=s.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,qr=s.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${q.emphasis};
`,Jr=s.p`
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 700;
  letter-spacing: -0.154px;
  color: ${q.titleFg};
`,Yr=s.p`
  margin: -8px 0 16px;
  font-size: 12px;
  line-height: 16px;
  color: ${q.bodyFg};
`,Xr=s.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 64px;
  margin-bottom: 20px;
  padding: 16px;
  border: 1px dashed ${({$active:e})=>e?q.primary:q.dropBorder};
  border-radius: 8px;
  background: ${({$active:e})=>e?`#f3f6fb`:K.white};
  color: #646864;
  font-family: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  text-align: center;
  cursor: pointer;
`,Zr=f`
  0%, 80%, 100% { opacity: 0.28; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`,Qr=s.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
  margin-bottom: 20px;
  pointer-events: none;
`,$r=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  flex-shrink: 0;
`,ei=s.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: ${q.emphasis};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${Zr} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`,ti=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${q.titleFg};
`,ni=s.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 40px;
  margin-bottom: 20px;
  padding: 0 12px;
  border: 1px solid ${q.subtleBorder};
  border-radius: 8px;
  background: ${K.white};
`,ri=s.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${q.titleFg};
`,ii=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${q.emphasis};
  cursor: pointer;

  svg {
    width: 16px;
    height: 16px;
  }
`,ai=s.div`
  position: relative;
  z-index: 1;
  pointer-events: auto;
`,oi=s.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  margin-bottom: 8px;
  padding: 12px;
  border: 1px solid ${q.blueBorder};
  border-radius: 8px;
  background: ${q.blueCard};
  cursor: pointer;
`,si=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  border: 1.5px solid ${({$checked:e})=>e?q.primary:`#68737d`};
  border-radius: 4px;
  background: ${({$checked:e})=>e?q.primary:K.white};
  box-sizing: border-box;
  color: ${K.white};

  svg {
    width: 10px;
    height: 10px;
  }
`,ci=s.span`
  display: block;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${q.titleFg};
`,li=s.span`
  display: block;
  margin-top: 4px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${q.titleFg};
`,ui=s.div`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 0 0 80px;
  gap: 12px;
  height: 80px;
  padding: 0 40px;
  border-top: 1px solid ${q.subtleBorder};
  background: ${K.white};
`,di=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,fi=s.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${q.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,pi=s.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: ${q.emphasis};
  color: ${K.white};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;
`,mi=s.button`
  height: 40px;
  padding: 0 16px;
  border: 1px solid #999b97;
  border-radius: 99px;
  background: ${K.white};
  color: ${q.emphasis};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.08);
  }
`,hi=s.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: ${q.disabledBg};
  color: ${q.disabledFg};
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.154px;
  cursor: default;
  pointer-events: none;
`,gi=s.span`
  display: inline-flex;
`,_i=s.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  padding: 32px;
  background: ${q.purpleBg};
`,vi=s.button`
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
  color: ${K.grey[600]};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 16px;
    height: 16px;
  }
`,yi=s.span`
  align-self: flex-start;
  height: 20px;
  padding: 2px 8px;
  border-radius: 99px;
  background: ${q.tagBg};
  color: ${K.white};
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: -0.0004px;
`,bi=s.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  margin-top: 20px;
  background: ${K.white};
  border: 1px solid ${q.cardBorder};
  border-radius: 16px;
  overflow: hidden;
`,xi=s.div`
  padding: 12px 24px;
  background: ${q.headerBg};
  border-bottom: 1px solid ${q.cardBorder};
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${q.titleFg};
`,Si=s.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 24px 40px 32px;
`,Ci=s.h3`
  margin: 16px 0 8px;
  font-size: 14px;
  line-height: 25px;
  font-weight: 700;
  color: #293239;

  &:first-child {
    margin-top: 0;
  }
`,wi=s.ul`
  margin: 0;
  padding-left: 20px;
  color: #293239;
  font-size: 14px;
  line-height: 25px;
  letter-spacing: -0.154px;

  strong {
    font-weight: 700;
  }
`,Ti=f`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
`,Ei=s.li`
  color: ${({$enhanced:e})=>e?q.success:`#293239`};

  ${({$enhanced:e})=>e&&a`
      animation: ${Ti} 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`,Di=s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: ${q.headerBg};
  border-top: 1px solid ${q.subtleBorder};
`,Oi=s.button`
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${q.emphasis};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
`,ki=s.span`
  color: #228f67;
`,Ai=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 88px;
  height: 32px;
  padding: 0 12px;
  border: none;
  border-radius: 99px;
  background: ${({$inactive:e})=>e?q.disabledBg:q.success};
  color: ${({$inactive:e})=>e?q.disabledFg:K.white};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.0004px;
  cursor: ${({$loading:e,$inactive:t})=>e?`progress`:t?`default`:`pointer`};

  &:disabled {
    cursor: ${({$loading:e})=>e?`progress`:`default`};
  }
`,ji=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 24px;
  height: 16px;
`,Mi=s.span`
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: ${K.white};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0.85;
  }

  animation: ${Zr} 1s ease-in-out infinite;

  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 160ms; }
  &:nth-child(3) { animation-delay: 320ms; }
`;function Ni({workflow:e,addons:t,docState:n,onPublish:r,isPublishing:i,isPublished:a}){let o=e.preview||[{heading:e.title,steps:[{text:`This retail workflow is ready to customize.`}]}];return(0,W.jsxs)(bi,{children:[(0,W.jsx)(xi,{children:e.title}),(0,W.jsx)(Si,{children:o.map(e=>{let r=e.steps.filter(e=>!e.enhanced||t?.[e.addon]);return(0,W.jsxs)(`div`,{children:[(0,W.jsx)(Ci,{children:e.heading}),(0,W.jsx)(wi,{children:r.map(t=>(0,W.jsxs)(Ei,{$enhanced:!!t.enhanced,children:[t.text,t.documentEnhanced&&n===`ready`?(0,W.jsxs)(ki,{children:[` `,`{Added from uploaded document crawl.}`]}):null]},`${e.heading}-${e.steps.indexOf(t)}`))})]},e.heading)})}),(0,W.jsxs)(Di,{children:[(0,W.jsx)(Oi,{type:`button`,style:e.hideArchive?{visibility:`hidden`}:void 0,children:`Archive`}),(0,W.jsx)(Ai,{type:`button`,onClick:r,disabled:i||a,$loading:i,$inactive:a,"aria-busy":i,"aria-label":i?`Saving`:a?`Saved`:`Save`,children:i?(0,W.jsxs)(ji,{"aria-hidden":`true`,children:[(0,W.jsx)(Mi,{}),(0,W.jsx)(Mi,{}),(0,W.jsx)(Mi,{})]}):`Save`})]})]})}function Pi({docName:e,docState:t,isDragOver:n,onPopulate:i,onClear:a,onDragOver:o,onDragLeave:s,onDrop:c}){return t===`processing`?(0,W.jsxs)(Qr,{role:`status`,"aria-live":`polite`,children:[(0,W.jsxs)($r,{"aria-hidden":`true`,children:[(0,W.jsx)(ei,{}),(0,W.jsx)(ei,{}),(0,W.jsx)(ei,{})]}),(0,W.jsx)(ti,{children:`This may take a few minutes. You can keep building out your agent.`})]}):t===`ready`?(0,W.jsxs)(ni,{children:[(0,W.jsx)(r,{"aria-hidden":`true`}),(0,W.jsx)(ri,{children:e}),(0,W.jsx)(ii,{type:`button`,onClick:a,"aria-label":`Remove ${e}`,children:(0,W.jsx)(Jn,{})})]}):(0,W.jsx)(Xr,{type:`button`,$active:n,onClick:i,onDragOver:o,onDragLeave:s,onDrop:c,children:`Drag and drop policies here.`})}function Fi({onClose:e,onComplete:t,onDoneForNow:n}){let[i,a]=(0,P.useState)(1),[o,s]=(0,P.useState)(Er[0].id),[c,l]=(0,P.useState)({}),[u,d]=(0,P.useState)({}),[f,p]=(0,P.useState)(!1),[h,g]=(0,P.useState)([]),[_,v]=(0,P.useState)([]),[y,b]=(0,P.useState)(`workflows`),[x,S]=(0,P.useState)(!1),C=(0,P.useRef)([]),w=(0,P.useRef)(()=>{}),T=Er.find(e=>e.id===o)||Er[0],E=T.addOns||Or,D=c[o]||{},O=u[o]||`empty`,k=h.includes(o),A=_.includes(o),j=(e,t)=>d(n=>({...n,[e]:t})),M=()=>{x?t?.():e?.()};w.current=M,(0,P.useEffect)(()=>{let e=e=>{e.key===`Escape`&&w.current()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,P.useEffect)(()=>()=>{C.current.forEach(e=>window.clearTimeout(e))},[]);let N=e=>{l(t=>{let n=t[o]||{};return{...t,[o]:{...n,[e]:!n[e]}}})},ee=()=>{let e=o;p(!1),j(e,`processing`);let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?800:Tr(Ar),n=window.setTimeout(()=>{d(t=>t[e]===`processing`?{...t,[e]:`ready`}:t)},t);C.current.push(n)};return(0,F.createPortal)((0,W.jsx)(Pr,{onMouseDown:M,children:y===`test`?(0,W.jsx)(Sr,{test:T.test,onClose:M,onDoneForNow:()=>{n?n():M()},onBackToWorkflow:()=>b(`workflows`),onBuildNextWorkflow:()=>{let e=o;S(!0),g(t=>t.includes(e)?t:[...t,e]);let t=Er.findIndex(t=>t.id===e);s(Er[Math.min(t+1,Er.length-1)].id),a(1),b(`workflows`)}}):(0,W.jsxs)(Fr,{role:`dialog`,"aria-labelledby":`retail-workflows-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,W.jsxs)(Ir,{children:[(0,W.jsx)(Lr,{children:(0,W.jsxs)(Rr,{children:[(0,W.jsxs)(zr,{children:[`Step `,i,` of 2`]}),i===1?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Br,{id:`retail-workflows-title`,children:`Give it some retail skills`}),(0,W.jsx)(Vr,{children:`Show your AI agent how to handle your most common retail requests.`}),(0,W.jsx)(Hr,{children:Er.map(e=>{let t=h.includes(e.id);return(0,W.jsxs)(Ur,{type:`button`,$selected:e.id===o,onClick:()=>{s(e.id),e.preview&&a(2)},children:[(0,W.jsx)(Wr,{"aria-hidden":`true`,$added:t,children:t?(0,W.jsx)(Yn,{}):(0,W.jsx)(r,{})}),(0,W.jsxs)(Kr,{children:[(0,W.jsx)(qr,{children:e.title}),t?(0,W.jsx)(Gr,{children:`Added`}):null]})]},e.id)})})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(Br,{id:`retail-workflows-title`,children:T.stepTitle||T.title}),(0,W.jsx)(Vr,{children:T.description||Dr}),(0,W.jsx)(Jr,{children:`Add your policies (optional)`}),(0,W.jsx)(Yr,{children:`Give it existing documentation so it does it your way.`}),(0,W.jsx)(Pi,{docName:T.doc||kr,docState:O,isDragOver:f,onPopulate:ee,onClear:()=>{j(o,`empty`)},onDragOver:e=>{e.preventDefault(),p(!0)},onDragLeave:()=>p(!1),onDrop:e=>{e.preventDefault(),ee()}}),(0,W.jsxs)(ai,{children:[(0,W.jsx)(Jr,{children:`Add related workflows (optional)`}),(0,W.jsx)(Vr,{children:`Get your AI agent to handle more.`}),E.map(e=>{let t=!!D[e.id];return(0,W.jsxs)(oi,{role:`checkbox`,"aria-checked":t,tabIndex:0,onClick:()=>N(e.id),onKeyDown:t=>{(t.key===` `||t.key===`Enter`)&&(t.preventDefault(),N(e.id))},children:[(0,W.jsx)(si,{$checked:t,"aria-hidden":`true`,children:t?(0,W.jsx)(m,{}):null}),(0,W.jsxs)(`span`,{children:[(0,W.jsx)(ci,{children:e.title}),(0,W.jsx)(li,{children:e.description})]})]},e.id)})]})]})]})}),(0,W.jsxs)(_i,{children:[(0,W.jsx)(vi,{type:`button`,onClick:M,"aria-label":`Close`,children:(0,W.jsx)(ge,{})}),(0,W.jsx)(yi,{children:`Retail workflow`}),(0,W.jsx)(Ni,{workflow:T,addons:D,docState:O,onPublish:()=>{if(h.includes(o)||_.includes(o))return;let e=o;v(t=>t.includes(e)?t:[...t,e]);let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?800:Tr(jr),n=window.setTimeout(()=>{g(t=>t.includes(e)?t:[...t,e]),v(t=>t.filter(t=>t!==e))},t);C.current.push(n)},isPublishing:A,isPublished:k})]})]}),(0,W.jsxs)(ui,{children:[(0,W.jsx)(fi,{type:`button`,onClick:M,children:`Close`}),(0,W.jsx)(di,{children:i===1?(0,W.jsx)(pi,{type:`button`,onClick:()=>a(2),children:`Next`}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(fi,{type:`button`,onClick:()=>a(1),children:`Back`}),k?(0,W.jsx)(mi,{type:`button`,onClick:()=>{S(!0),b(`test`)},children:`Test your AI agent again`}):(0,W.jsx)(Kn,{content:`Please save before testing in your AI agent.`,placement:`top`,type:`dark`,zIndex:1100,children:(0,W.jsx)(gi,{children:(0,W.jsx)(hi,{type:`button`,disabled:!0,children:`Test your AI agent again`})})})]})})]})]})}),document.body)}var Ii=(0,P.forwardRef)(({title:e,titleId:t,...n},r)=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,W.jsx)(`title`,{id:t,children:e}):null,(0,W.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:1.25,d:`M3 9l3 3 7-7`})]})),Li=(0,P.forwardRef)(({title:e,titleId:t,...n},r)=>(0,W.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:16,height:16,focusable:`false`,viewBox:`0 0 16 16`,ref:r,"aria-labelledby":t,...n,children:[e?(0,W.jsx)(`title`,{id:t,children:e}):null,(0,W.jsx)(`path`,{fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,d:`M1.74 3.86c.56-.84 1.28-1.56 2.12-2.12M.65 9.51C.55 9.02.5 8.52.5 8c0-.51.05-1.01.15-1.5m3.21 7.75a7.474 7.474 0 01-2.11-2.12m7.76 3.22c-.49.1-.99.15-1.51.15-.51 0-1.02-.05-1.5-.15m7.76-3.21c-.56.84-1.28 1.56-2.12 2.12m3.21-7.76c.1.48.15.99.15 1.5s-.05 1.02-.15 1.5m-3.22-7.76c.84.56 1.57 1.28 2.13 2.12M6.5.65C6.98.55 7.49.5 8 .5s1.02.05 1.5.15`})]})),Ri=``+new URL(`retail-done-illustration-C1JnXxge.png`,import.meta.url).href,zi=[`Set up support channels`,`Added automated refund workflows`,`Added order management and tracking`,`Added returns and exchanges workflows`],Bi=[`Expand knowledge base`,`Add more automated retail workflows`],Vi=f`
  from { opacity: 0; }
  to { opacity: 1; }
`,Hi=f`
  from { opacity: 0; transform: translateY(14px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,Ui=s.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(23, 26, 28, 0.45);
  backdrop-filter: blur(6px);
  animation: ${Vi} 0.24s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Wi=s.div`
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
  animation: ${Hi} 0.24s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Gi=s.div`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 448px;
  background: #eff9e6;
  overflow: hidden;
`,Ki=s.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 410px;
  max-width: 100%;
  padding: 48px 40px;
  flex-shrink: 0;
`,qi=s.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: #2f3941;
`,Ji=s.p`
  margin: 0 0 32px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3941;
`,Yi=s.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`,Xi=s.li`
  display: flex;
  align-items: flex-start;
  gap: 11px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  font-weight: ${({$done:e})=>e?600:400};
  color: #2f3941;
`,Zi=s.span`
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
`,Qi=s.span`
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
`,$i=s.img`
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
`,ea=s.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 24px 48px 24px 40px;
  background: #fff;
`,ta=s.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  max-width: 562px;
  margin-right: auto;
`,na=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: #2f3941;
`,ra=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: #2f3941;
`,ia=s.button`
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
`,aa=s.button`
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
`;function oa({onSeePlans:e,onKeepExploring:t,onClose:n}){let r=(0,P.useRef)(n);return r.current=n,(0,P.useEffect)(()=>{let e=e=>{e.key===`Escape`&&r.current?.()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,F.createPortal)((0,W.jsx)(Ui,{onMouseDown:n,children:(0,W.jsxs)(Wi,{role:`dialog`,"aria-labelledby":`retail-done-title`,onMouseDown:e=>e.stopPropagation(),children:[(0,W.jsxs)(Gi,{children:[(0,W.jsxs)(Ki,{children:[(0,W.jsx)(qi,{id:`retail-done-title`,children:`Look at that, you built an AI agent`}),(0,W.jsx)(Ji,{children:`See how quick that was? You can always change things in the Admin Center later on.`}),(0,W.jsxs)(Yi,{children:[zi.map(e=>(0,W.jsxs)(Xi,{$done:!0,children:[(0,W.jsx)(Zi,{"aria-hidden":`true`,children:(0,W.jsx)(Ii,{})}),e]},e)),Bi.map(e=>(0,W.jsxs)(Xi,{children:[(0,W.jsx)(Qi,{"aria-hidden":`true`,children:(0,W.jsx)(Li,{})}),e]},e))]})]}),(0,W.jsx)($i,{src:Ri,alt:``})]}),(0,W.jsxs)(ea,{children:[(0,W.jsxs)(ta,{children:[(0,W.jsx)(na,{children:`Great progress, there’s more to see ahead`}),(0,W.jsx)(ra,{children:`Everything you’ve done is safely saved. You can go forth and explore Zendesk and when you’re ready to improve your AI agent, jumping back in will be smooth and easy.`})]}),(0,W.jsx)(ia,{type:`button`,onClick:e,children:`See plan options`}),(0,W.jsx)(aa,{type:`button`,onClick:t,children:`Keep exploring Zendesk`})]})]})}),document.body)}var J=j,Y={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`},sa=J.white,ca=J.white;J.white,J.white;var X=`cubic-bezier(0.16, 1, 0.3, 1)`,la=`cubic-bezier(0.33, 0, 0.2, 1)`,ua=360,da=720,fa=1e3,pa=216,ma=392,ha=`100%`,ga=h`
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
`;f`
  from {
    clip-path: inset(0 0 0 100%);
    opacity: 0.45;
  }
  to {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
`;var _a=f`
  from {
    clip-path: inset(0 0 0 0);
    opacity: 1;
  }
  to {
    clip-path: inset(0 100% 0 0);
    opacity: 1;
  }
`,va=f`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ya=560,ba=f`
  from {
    opacity: 0;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,xa=f`
  from {
    opacity: 0;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,Sa=f`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-28px);
  }
`,Ca=f`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(28px);
  }
`,wa=f`
  from {
    opacity: 0;
    transform: scale(0.82);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`,Ta=s.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
  background: ${J.white};

  @media (max-width: 1024px) {
    padding: 32px;
  }

  @media (max-width: 768px) {
    padding: 24px;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
`,Ea=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 32px;
`,Da=s.section`
  margin-bottom: 40px;
`,Oa=s.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`,ka=s(t)`
  width: 18px;
  height: 18px;
  color: ${Y.accent};
  flex-shrink: 0;
`,Aa=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,ja=s.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(100, 104, 100, 0.08);
  color: ${Y.emphasis};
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
`;function Ma(){return e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)}}function Na({children:e}){let t=Ma();return(0,W.jsx)(ja,{type:`button`,onMouseMove:t,children:e})}var Pa=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: ${Y.accent};

  svg {
    width: 16px;
    height: 16px;
  }
`;function Fa({children:e,icon:t,...n}){let r=Ma();return(0,W.jsxs)(ja,{type:`button`,onMouseMove:r,...n,children:[t&&(0,W.jsx)(Pa,{children:(0,W.jsx)(t,{"aria-hidden":`true`})}),e]})}var Ia=s.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: rgba(141, 89, 177, 0.96);
  color: ${J.white};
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
`;function La({children:e,icon:t,...n}){return(0,W.jsxs)(Ia,{type:`button`,onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*100,r=(e.clientY-t.top)/t.height*100;e.currentTarget.style.setProperty(`--glow-x`,`${n}%`),e.currentTarget.style.setProperty(`--glow-y`,`${r}%`)},...n,children:[t&&(0,W.jsx)(t,{"aria-hidden":`true`}),e]})}var Ra=s.div`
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
`,za=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Ba=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`,Va=s.div`
  width: 300px;
  height: 12px;
  background: rgba(100, 104, 100, 0.16);
  border-radius: 6px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
  }
`,Ha=s.div`
  height: 100%;
  background: ${Y.successFg};
  border-radius: 6px;
  transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Ua=s(A)`
  && {
    margin: 0;
    color: ${Y.descFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
    white-space: nowrap;
  }
`,Wa=s.div`
  display: flex;
  align-items: stretch;
  gap: 0;
  width: 100%;
  background: ${J.white};
  border-radius: 16px;
  /* Allow AI glow blobs to extend past the left card edge. */
  overflow: visible;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`,Ga=s.div`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${Y.cardBorder};
  border-right: none;
  border-radius: 16px 0 0 16px;
  background: ${J.white};
  /* Glow sits at the left edge; don't clip horizontally. */
  overflow-x: visible;
  overflow-y: hidden;

  @media (max-width: 1024px) {
    border-radius: 16px 16px 0 0;
    border-right: 1px solid ${Y.cardBorder};
    border-bottom: none;
  }
`,Ka=s.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  position: relative;
`,qa=s.div`
  position: absolute;
  left: 0;
  width: ${ha};
  top: ${({$top:e})=>e}px;
  height: ${({$height:e})=>e}px;
  background: ${({$done:e,$wiping:t})=>e&&!t?ca:sa};
  pointer-events: none;
  z-index: 0;
  transition:
    top ${ua}ms ${X},
    height ${ua}ms ${X};

  ${({$wiping:e})=>e&&a`
      animation: ${_a} ${da}ms ${la} forwards;
    `}

  @media (max-width: 1024px) {
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none !important;
  }
`,Ja=s.div`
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
    ${({$open:e})=>e?Y.inputBorder:Y.cardBorder};
  background: transparent;

  /* Row fill sits below card-level AI glow overlay. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${J.white};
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
`,Ya=s.div`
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
`,Xa=s.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  margin: 0;
  border: none;
  background: transparent;
  color: ${Y.linkFg};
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
`,Za=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${va} ${ua}ms ${X} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Qa=s.div`
  display: grid;
  grid-template-rows: ${({$open:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows ${ua}ms ${X};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,$a=s.div`
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 32px;
`,eo=s.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
  padding-left: 52px;
  box-sizing: border-box;
  animation: ${va} ${ua}ms ${X} both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,to=s.span`
  display: inline-flex;
  transition: transform ${ua}ms ${X};
  transform: rotate(${({$open:e})=>e?`180deg`:`0deg`});

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,no=s.div`
  display: flex;
  flex-direction: row;
  align-items: ${({$open:e})=>e?`flex-start`:`center`};
  gap: 12px;
  width: 100%;

  ${({$interactive:e})=>e&&a`
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    `}
`,ro=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0;
  min-width: 0;
  max-width: 690px;
  padding-top: ${({$open:e})=>e?`8px`:`0`};
  pointer-events: none;
  justify-content: center;
`,io=s.span`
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
    color: ${({$done:e})=>e?Y.successFg:J.grey[600]};
  }

  ${({$done:e})=>e&&a`
      animation: ${wa} 0.32s ${X} both;
    `}

  &:hover {
    background: rgba(47, 49, 48, 0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`,ao=s.span`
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
  color: ${J.grey[600]};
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
`,oo=s.button`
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
`,so=s(oo)`
  height: 40px;
  padding: 10px 16px;
  background: ${Y.emphasis};
  color: ${J.white};
`,co=s(oo)`
  background: transparent;
  color: ${Y.emphasis};
`,lo=s.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 10px 16px;
  border: none;
  border-radius: 99px;
  background: ${J.white};
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${Y.emphasis};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,uo=s.span`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
`,fo=s.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${Y.emphasis};
  white-space: nowrap;
`,po=s.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: -0.0004px;
  color: ${Y.eyebrowFg};
  white-space: nowrap;
`,mo=f`
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`,ho=f`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(16px);
  }
`,go=s.div`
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
  background: ${J.white};
  box-shadow: 0 16px 12px rgba(12, 12, 13, 0.16);
  animation: ${({$closing:e})=>e?a`
          ${ho} 0.22s ease-in both
        `:a`
          ${mo} 0.3s cubic-bezier(0.16, 1, 0.3, 1) both
        `};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,_o=s.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${Y.successFg};

  svg {
    width: 20px;
    height: 20px;
  }
`,vo=s.div`
  flex: 1 1 0;
  min-width: 0;
`,yo=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Y.successFg};
`,bo=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.154px;
  color: ${Y.emphasis};
`,xo=s.button`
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
  color: ${J.grey[600]};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 14px;
    height: 14px;
  }
`,So=3200,Co=220;function wo({onDismiss:e}){let[t,n]=(0,P.useState)(!1);return(0,P.useEffect)(()=>{let e=window.setTimeout(()=>n(!0),So);return()=>window.clearTimeout(e)},[]),(0,P.useEffect)(()=>{if(!t)return;let n=window.setTimeout(e,Co);return()=>window.clearTimeout(n)},[t,e]),(0,W.jsxs)(go,{$closing:t,role:`status`,"aria-live":`polite`,children:[(0,W.jsx)(_o,{"aria-hidden":`true`,children:(0,W.jsx)(o,{})}),(0,W.jsxs)(vo,{children:[(0,W.jsx)(yo,{children:`Copied email to clipboard`}),(0,W.jsx)(bo,{children:`Send an email to see how your support is shaping up`})]}),(0,W.jsx)(xo,{type:`button`,"aria-label":`Dismiss`,onClick:()=>n(!0),children:(0,W.jsx)(ge,{})})]})}var To={primary:so,basic:co};function Eo(e){let t={"data-accordion-action":!0,"data-variant":e.variant};if(e.variant===`purple-glow`)return(0,W.jsx)(La,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`copilot-prompt`)return(0,W.jsx)(Fa,{icon:e.icon,...t,children:e.label},e.label);if(e.variant===`share-email`)return(0,W.jsxs)(lo,{type:`button`,onClick:e.onClick,...t,children:[(0,W.jsx)(Se,{"aria-hidden":`true`}),(0,W.jsxs)(uo,{children:[(0,W.jsx)(fo,{children:e.label}),(0,W.jsx)(po,{children:e.sublabel})]})]},e.label);let n=To[e.variant];if(!n)return null;let r=e.icon,i=e.iconEnd;return(0,W.jsxs)(n,{type:`button`,onClick:e.onClick,...t,children:[r&&(0,W.jsx)(r,{"aria-hidden":`true`}),e.label,i&&(0,W.jsx)(i,{"aria-hidden":`true`})]},e.label)}function Do(e){let t=e.find(e=>e.column===`admin`),n=e.find(e=>e.column===`team`);return(0,W.jsxs)(ko,{children:[t&&(0,W.jsxs)(Ao,{children:[(0,W.jsx)(jo,{children:`For admins like you`}),Eo(t)]}),n&&(0,W.jsxs)(Ao,{children:[(0,W.jsx)(jo,{children:`For your team`}),Eo(n)]})]})}var Oo=(0,P.forwardRef)(function({taskId:e,open:t,done:n,wiping:r,hidden:i=!1,title:a,description:o,actions:s=[],actionsLayout:c,onToggle:u,onToggleDone:d},f){let p=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),u())},m=(e,t)=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t(e))},h=(0,W.jsxs)(ro,{"data-accordion-chrome":!0,$open:t,children:[t?(0,W.jsx)(ae,{isBold:!0,style:{margin:0,color:`#293239`,fontSize:`18px`,lineHeight:`24px`,letterSpacing:`-0.45px`},children:a}):(0,W.jsx)(ne,{style:{margin:0,color:Y.eyebrowFg,fontWeight:400,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:a}),t&&(0,W.jsx)(A,{style:{margin:0,color:Y.descFg,fontSize:`14px`,lineHeight:`20px`,letterSpacing:`-0.154px`},children:o})]});return(0,W.jsxs)(Ja,{ref:f,"data-v6-accordion-item":!0,"data-task-id":e,$open:t,$done:n,$wiping:r,$hidden:i,children:[(0,W.jsxs)(no,{"data-accordion-chrome":!0,$open:t,$interactive:!t,role:t?void 0:`button`,tabIndex:t?void 0:0,onClick:t?void 0:u,onKeyDown:t?void 0:p,"aria-expanded":t?void 0:!1,children:[(0,W.jsx)(io,{"data-accordion-control":!0,$done:n,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),n?t?d(e):u():d(e)},onKeyDown:e=>m(e,e=>{n?t?d(e):u():d(e)}),"aria-label":n?t?`Mark as not done`:`Expand`:`Mark as done`,children:n?(0,W.jsx)(l,{"aria-hidden":`true`}):(0,W.jsx)(we,{"aria-hidden":`true`})}),h,(0,W.jsx)(ao,{"data-accordion-control":!0,role:`button`,tabIndex:0,onClick:e=>{e.stopPropagation(),u()},onKeyDown:e=>m(e,()=>u()),"aria-expanded":t,"aria-label":t?`Collapse`:`Expand`,children:(0,W.jsx)(to,{$open:t,"aria-hidden":`true`,children:(0,W.jsx)(ce,{})})})]}),(0,W.jsx)(Qa,{$open:t,children:(0,W.jsxs)($a,{children:[t&&s.length>0&&(0,W.jsx)(eo,{children:c===`copilot-columns`?Do(s):s.map(e=>Eo(e))}),t&&(0,W.jsx)(Za,{children:(0,W.jsx)(Xa,{type:`button`,onClick:d,children:n?`Mark as not done`:`Mark as done`})})]})})]})}),ko=s.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  align-items: flex-start;
  width: 100%;
`,Ao=s.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
`,jo=s.span`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${Y.emphasis};
`,Mo=s.div`
  position: relative;
  flex: 0 0 ${ma}px;
  width: ${ma}px;
  min-width: ${ma}px;
  align-self: stretch;
  padding: 0;
  box-sizing: border-box;
  border: 1px solid ${Y.visualBorder};
  border-left: none;
  border-radius: 0 16px 16px 0;
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    width: 100%;
    min-width: 0;
    border-radius: 0 0 16px 16px;
    border-left: 1px solid ${Y.visualBorder};
    border-top: none;
    min-height: 280px;
  }

  @media (max-width: 640px) {
    display: none;
  }
`,No=s.div`
  position: absolute;
  inset: 0;
  background: ${({$color:e})=>e};
  transition: ${({$animate:e})=>e?`background-color ${ya}ms ${X}`:`none`};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Po=s.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
`,Fo=s.img`
  position: ${({$layered:e})=>e?`absolute`:`relative`};
  display: block;
  max-height: 100%;
  max-width: ${({$idleVisual:e,$copilotVisual:t,$knowledgeVisual:n})=>e?`min(100%, 300px)`:t?`228px`:n?`200px`:`250px`};
  width: auto;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  animation: ${({$animation:e})=>e?a`${e} ${ua}ms ${X} both`:`none`};

  @media (max-width: 1024px) {
    max-width: min(420px, 100%);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;function Io(e,t){return e&&t?Y.green100:Y.blue200}var Lo=[`What can admin copilot do?`,`Help me get started`,`Show me examples`],Ro={"ai-agent":w,knowledge:de,copilot:Oe,default:Ee},zo={"ai-agent":le,knowledge:N,copilot:`Copilot knowledge illustration`},Bo=`support@joescoffee.zendesk.com`;function Vo(e){return e?[{label:`Ask AI agent customer questions`,icon:Te,variant:`primary`}]:[{label:`Create an AI agent`,icon:Te,variant:`primary`}]}function Ho(e){return e?`Ask your AI agent a few questions and see how it handles them.`:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`}function Uo(e){return e?`Your AI agent can handle retail requests from start to finish.`:`Show your AI agent how to handle returns, orders, deliveries, and more.`}function Wo(e,t=!1){return e.id===`ai-agent`?Ho(t):e.id===`retail-workflows`?Uo(t):e.description}var Z=[{id:`ai-agent`,title:`Let AI take the easy ones`,description:`Deliver instant, 24/7 answers to common requests. Get started in a few clicks—no training or scripting needed.`,actions:[{label:`Create an AI agent`,icon:Te,variant:`primary`}]},{id:`knowledge`,title:`Power your AI agent`,description:`The more content you add, the more your AI agent can answer.`,actions:[{label:`Review knowledge`,icon:Ce,variant:`primary`},{label:`Add knowledge`,variant:`basic`}]},{id:`retail-workflows`,title:`Give it some retail skills`,description:`Show your AI agent how to handle returns, orders, deliveries, and more.`,actions:[{label:`Add retail workflows`,icon:qn,variant:`primary`}]},{id:`copilot`,title:`Give everyone a copilot`,description:`Copilot guides agents through tickets and helps admins optimize.`,layout:`copilot-columns`,actions:[{label:`What can admin copilot do?`,icon:t,variant:`copilot-prompt`,column:`admin`},{label:`See agent copilot on a ticket`,iconEnd:b,variant:`primary`,column:`team`}]},{id:`ticket`,title:`Try a real ticket`,description:`Bring in a customer email and see how it works in Zendesk.`,actions:[{label:`Connect external email`,icon:be,variant:`primary`},{label:`Share support email`,sublabel:Bo,variant:`share-email`}]},{id:`team`,title:`Bring in your team`,description:`Invite your teammates to jump in and try it for themselves.`,actions:[{label:`Invite team`,icon:xe,variant:`primary`}]}],Go=Z.length;function Ko(e){return e?Z.findIndex(t=>t.id===e):-1}function qo(e){return e===`knowledge`}function Jo(e){return e===`copilot`}var Yo=`idle`;function Xo(e,t){return e&&t?t:Yo}function Zo(e){return e===Yo?De:Ro[e]||Ro.default}function Qo(e,t){if(!e)return{openRowGradient:null,aiGlowOpen:null};let n=e.getBoundingClientRect(),r=null,i=null;if(t){let a=e.querySelector(`[data-v6-accordion-item][data-task-id="${t}"]`);if(a){let e=a.getBoundingClientRect(),t=e.top-n.top,o=e.height;r={top:t,height:o},i={top:t,height:o}}}return{openRowGradient:r,aiGlowOpen:i}}function $o({aiGlowOpen:e,openRowDone:t}){return e?(0,W.jsx)(Ya,{$top:e.top,$height:e.height,"aria-hidden":`true`,children:(0,W.jsx)(`img`,{src:t?ke:Ae,alt:``})}):null}function es({taskId:e,active:t,done:n}){let r=Xo(t,e),i=(0,P.useRef)(r),a=(0,P.useRef)(!0),[o,s]=(0,P.useState)(!1),[c,l]=(0,P.useState)({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1});(0,P.useEffect)(()=>{s(!0)},[]),(0,P.useLayoutEffect)(()=>{if(a.current){a.current=!1,i.current=r;return}let e=i.current;if(e===r)return;let t=Ko(e===Yo?null:e),n=Ko(r===Yo?null:r),o=1;t<0&&n>=0?o=1:n<0&&t>=0?o=-1:n>t?o=1:n<t&&(o=-1),l({outgoingVisualKey:e||null,incomingVisualKey:r,direction:o,animateEnter:e===Yo});let s=window.setTimeout(()=>{l({outgoingVisualKey:null,incomingVisualKey:r,direction:1,animateEnter:!1}),i.current=r},ua);return()=>window.clearTimeout(s)},[r]);let u=Io(t,n),d=c.incomingVisualKey??r,f=d===Yo,p=qo(d),m=Jo(d),h=c.direction>0?ba:xa,g=c.direction>0?Sa:Ca;return(0,W.jsxs)(Mo,{"aria-hidden":`true`,children:[(0,W.jsx)(No,{$color:u,$animate:o}),(0,W.jsxs)(Po,{children:[c.outgoingVisualKey&&(0,W.jsx)(Fo,{$layered:!0,$idleVisual:c.outgoingVisualKey===Yo,$copilotVisual:Jo(c.outgoingVisualKey),$knowledgeVisual:qo(c.outgoingVisualKey),$animation:g,src:Zo(c.outgoingVisualKey),alt:``}),d&&(0,W.jsx)(Fo,{$layered:!!c.outgoingVisualKey,$idleVisual:f,$copilotVisual:m,$knowledgeVisual:p,$animation:c.outgoingVisualKey||c.animateEnter?h:void 0,src:Zo(d),alt:f?``:zo[d]??``})]})]})}function ts(){let e=Z[0];return(0,W.jsx)(Oo,{taskId:e.id,open:!1,done:!0,wiping:!1,title:e.title,description:Wo(e,!0),actions:[],onToggle:()=>{},onToggleDone:()=>{}})}function ns({dropInKey:e=0,topSectionReady:t=!0,firstSlotRef:n,welcomeActive:r=!1}){let i=e>(0,P.useRef)(e).current,a=r&&!i,[o,s]=(0,P.useState)(()=>r?null:Z[0].id),[c,l]=(0,P.useState)({}),[u,d]=(0,P.useState)(null),[f,p]=(0,P.useState)(null),[m,h]=(0,P.useState)(!1),g=(0,P.useRef)(c),_=(0,P.useRef)(0),v=(0,P.useRef)(null),[y,b]=(0,P.useState)(null),[C,w]=(0,P.useState)(null),T=(0,P.useCallback)(e=>e===`ai-agent`?i||!!c[`ai-agent`]:!!c[e],[i,c]),E=(0,P.useCallback)(()=>{let e=v.current,{openRowGradient:t,aiGlowOpen:n}=Qo(e,o);b(t),w(n)},[o]);(0,P.useEffect)(()=>{g.current=c},[c]),(0,P.useEffect)(()=>()=>window.clearTimeout(_.current),[]),(0,P.useEffect)(()=>{if(!u)return;let e=window.setTimeout(()=>d(null),da);return()=>window.clearTimeout(e)},[u]),(0,P.useEffect)(()=>{!i||!t||(l(e=>({...e,"ai-agent":!0})),s(`knowledge`))},[i,t]);let D=o?T(o):!1,k=e=>{s(t=>t===e?null:e)},A=(0,P.useCallback)(e=>{g.current[e]||(s(e),d(e),l(t=>({...t,[e]:!0})),window.clearTimeout(_.current),_.current=window.setTimeout(()=>{let t=g.current,n=Z.findIndex(t=>t.id===e),r=[...Z.slice(n+1),...Z.slice(0,n)].find(e=>!t[e.id]);r&&s(r.id)},fa))},[]),j=(e,t)=>{if(t.stopPropagation(),c[e]){window.clearTimeout(_.current),d(null),l(t=>({...t,[e]:!1})),s(e);return}A(e)},M=()=>p(null),N=()=>{p(null),A(`retail-workflows`)},ee=()=>{p(null),ue(!0)},re=Z.reduce((e,t)=>t.id===`ai-agent`?e+(i||c[`ai-agent`]?1:0):e+ +!!c[t.id],0),oe=re===Go,[se,ce]=(0,P.useState)(!1),[le,ue]=(0,P.useState)(!1),[de,fe]=(0,P.useState)(null),[me,ge]=(0,P.useState)(!1),[_e,ve]=(0,P.useState)(!1),ye=(0,P.useRef)(!1);(0,P.useEffect)(()=>{oe&&!ye.current&&(ye.current=!0,ce(!0))},[oe]);let be=(0,P.useCallback)(()=>{ce(!1),fe(`success`),ge(!0)},[]),xe=(0,P.useCallback)(()=>{ue(!1),fe(`retail`),ge(!0)},[]),Se=(0,P.useCallback)(()=>{ue(!1),A(`retail-workflows`)},[A]),Ce=(0,P.useCallback)(()=>{ce(!1),ve(!0)},[]),we=(0,P.useCallback)(()=>{ge(!1),de===`retail`?ue(!0):ce(!0),fe(null)},[de]),Te=(0,P.useCallback)(()=>{ge(!1),ve(!0)},[]);(0,P.useLayoutEffect)(()=>{E();let e=v.current;if(!e)return;let t=o?e.querySelector(`[data-v6-accordion-item][data-task-id="${o}"]`):null,n=new ResizeObserver(E);return n.observe(e),t&&n.observe(t),window.addEventListener(`resize`,E),()=>{n.disconnect(),window.removeEventListener(`resize`,E)}},[o,E,i,t,u,c]);let Ee=(0,P.useCallback)(async()=>{try{await navigator.clipboard.writeText(Bo)}catch{let e=document.createElement(`textarea`);e.value=Bo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}h(!0)},[]),De=(0,P.useCallback)(()=>h(!1),[]),Oe=(e,t=!1)=>(e.id===`ai-agent`?Vo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>p(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>p(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>p(`articles`)}:e.id===`retail-workflows`&&t.label===`Add retail workflows`?{...t,onClick:()=>p(`retail-workflows`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>p(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:Ee}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>p(`invite-team`)}:t),ke=e=>{let s=e.id===`ai-agent`;if(s&&r&&!i)return(0,W.jsx)(Oo,{taskId:e.id,open:o===e.id,done:!1,wiping:!1,title:e.title,description:Wo(e,!1),actions:Oe(e,!1),actionsLayout:e.layout,onToggle:()=>k(e.id),onToggleDone:t=>j(e.id,t)},e.id);if(s&&i)return(0,W.jsx)(Oo,{taskId:e.id,ref:n,hidden:!t,open:o===e.id,done:!0,wiping:!1,title:e.title,description:Wo(e,!0),actions:Oe(e,!0),actionsLayout:e.layout,onToggle:()=>k(e.id),onToggleDone:t=>j(e.id,t)},e.id);let l=!a&&o===e.id,d=e.id===`ai-agent`?T(`ai-agent`):!!c[e.id];return(0,W.jsx)(Oo,{taskId:e.id,open:l,done:d,wiping:u===e.id,title:e.title,description:Wo(e,d),actions:Oe(e,d),actionsLayout:e.layout,onToggle:()=>k(e.id),onToggleDone:t=>j(e.id,t)},e.id)},Ae=a&&o===`ai-agent`,je=Ae?`ai-agent`:o,Me=Ae||!a&&!!o,Ne=Ae?!1:je?T(je):!1;return _e?(0,W.jsx)(Fs,{}):(0,W.jsxs)(Ta,{"aria-label":`Launchpad`,children:[(0,W.jsx)(ga,{}),(0,W.jsx)(os,{}),(0,W.jsx)(ss,{}),(0,W.jsxs)(`section`,{children:[(0,W.jsxs)(Ra,{children:[(0,W.jsxs)(za,{children:[(0,W.jsx)(ae,{tag:`h2`,style:{margin:0,color:Y.defaultFg},children:`Set up your trial essentials`}),(0,W.jsx)(ne,{style:{margin:0,color:Y.descFg},children:`Your trial is taking shape with content pulled from your website. Keep going to see what Zendesk can do.            `})]}),(0,W.jsxs)(Ba,{children:[(0,W.jsxs)(Ua,{children:[re,` of `,Go,` completed`]}),(0,W.jsx)(Va,{children:(0,W.jsx)(Ha,{style:{width:`${re/Go*100}%`}})})]})]}),(0,W.jsxs)(Wa,{children:[(0,W.jsxs)(Ga,{ref:v,children:[(0,W.jsx)($o,{aiGlowOpen:C,openRowDone:D}),y&&u===o&&(0,W.jsx)(qa,{$top:y.top,$height:y.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,W.jsx)(Ka,{"data-v6-accordion":!0,children:Z.map(e=>ke(e))})]}),(0,W.jsx)(es,{taskId:je,active:Me,done:Ne})]})]}),f===`articles`&&(0,W.jsx)(he,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>p(null),onResolved:()=>p(null)}),f===`add`&&(0,W.jsx)(ie,{onClose:()=>p(null)}),f===`retail-workflows`&&(0,W.jsx)(Fi,{onClose:M,onComplete:N,onDoneForNow:ee}),f===`ask-agent`&&(0,W.jsx)(te,{onClose:()=>p(null)}),f===`connect-email`&&(0,W.jsx)(O,{onClose:()=>p(null)}),f===`invite-team`&&(0,W.jsx)(x,{onClose:()=>p(null)}),le&&!me&&(0,W.jsx)(oa,{onSeePlans:xe,onKeepExploring:Se,onClose:()=>ue(!1)}),se&&!me&&(0,W.jsx)(S,{onSeePlans:be,onKeepExploring:Ce,onClose:()=>ce(!1)}),me&&(0,W.jsx)(pe,{onNotNow:Te,onClose:we}),m&&(0,F.createPortal)((0,W.jsx)(wo,{onDismiss:De}),document.body)]})}var rs=()=>Object.fromEntries(Z.map(e=>[e.id,!0]));function is(){let[e,t]=(0,P.useState)(null),[n,r]=(0,P.useState)(rs),[i,a]=(0,P.useState)(null),[o,s]=(0,P.useState)(null),[c,l]=(0,P.useState)(!1),u=(0,P.useRef)(null),[d,f]=(0,P.useState)(null),[p,m]=(0,P.useState)(null),h=(0,P.useCallback)(()=>{let t=u.current,{openRowGradient:n,aiGlowOpen:r}=Qo(t,e);f(n),m(r)},[e]),g=e?!!n[e]:!1;(0,P.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),da);return()=>window.clearTimeout(e)},[i]),(0,P.useLayoutEffect)(()=>{h();let t=u.current;if(!t)return;let n=e?t.querySelector(`[data-v6-accordion-item][data-task-id="${e}"]`):null,r=new ResizeObserver(h);return r.observe(t),n&&r.observe(n),window.addEventListener(`resize`,h),()=>{r.disconnect(),window.removeEventListener(`resize`,h)}},[e,h,i,n]);let _=e=>{t(t=>t===e?null:e)},v=(e,i)=>{if(i.stopPropagation(),n[e]){a(null),r(t=>({...t,[e]:!1})),t(e);return}a(e),r(t=>({...t,[e]:!0}))},y=(0,P.useCallback)(async()=>{try{await navigator.clipboard.writeText(Bo)}catch{let e=document.createElement(`textarea`);e.value=Bo,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e)}l(!0)},[]),b=(0,P.useCallback)(()=>l(!1),[]),S=(e,t=!1)=>(e.id===`ai-agent`?Vo(t):e.actions).map(t=>e.id===`ai-agent`&&(t.label===`Create an AI agent`||t.label===`Ask AI agent customer questions`)?{...t,onClick:()=>s(`ask-agent`)}:e.id===`knowledge`&&t.label===`Add knowledge`?{...t,onClick:()=>s(`add`)}:e.id===`knowledge`&&t.label===`Review knowledge`?{...t,onClick:()=>s(`articles`)}:e.id===`retail-workflows`&&t.label===`Add retail workflows`?{...t,onClick:()=>s(`retail-workflows`)}:e.id===`ticket`&&t.label===`Connect external email`?{...t,onClick:()=>s(`connect-email`)}:e.id===`ticket`&&t.variant===`share-email`?{...t,onClick:y}:e.id===`team`&&t.label===`Invite team`?{...t,onClick:()=>s(`invite-team`)}:t);return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(ga,{}),(0,W.jsxs)(Wa,{children:[(0,W.jsxs)(Ga,{ref:u,children:[(0,W.jsx)($o,{aiGlowOpen:p,openRowDone:g}),d&&i===e&&(0,W.jsx)(qa,{$top:d.top,$height:d.height,$done:!1,$wiping:!0,"aria-hidden":`true`}),(0,W.jsx)(Ka,{"data-v6-accordion":!0,children:Z.map(t=>{let r=!!n[t.id];return(0,W.jsx)(Oo,{taskId:t.id,open:e===t.id,done:r,wiping:i===t.id,title:t.title,description:Wo(t,r),actions:S(t,r),actionsLayout:t.layout,onToggle:()=>_(t.id),onToggleDone:e=>v(t.id,e)},t.id)})})]}),(0,W.jsx)(es,{taskId:e,active:!!e,done:e?!!n[e]:!1})]}),o===`articles`&&(0,W.jsx)(he,{variant:`knowledge`,includeCrawlerFirst:!0,onClose:()=>s(null),onResolved:()=>s(null)}),o===`add`&&(0,W.jsx)(ie,{onClose:()=>s(null)}),o===`retail-workflows`&&(0,W.jsx)(Fi,{onClose:()=>s(null)}),o===`ask-agent`&&(0,W.jsx)(te,{onClose:()=>s(null)}),o===`connect-email`&&(0,W.jsx)(O,{onClose:()=>s(null)}),o===`invite-team`&&(0,W.jsx)(x,{onClose:()=>s(null)}),c&&(0,F.createPortal)((0,W.jsx)(wo,{onDismiss:b}),document.body)]})}var as=Ta;function os(){return(0,W.jsxs)(Ea,{children:[(0,W.jsx)(A,{style:{margin:0,color:Y.eyebrowFg},children:`Launchpad`}),(0,W.jsx)(D,{tag:`h1`,style:{margin:0,fontSize:`26px`,lineHeight:`32px`,color:Y.defaultFg},children:`Unlock the full potential of Zendesk`})]})}function ss(){return(0,W.jsxs)(Da,{children:[(0,W.jsxs)(Oa,{children:[(0,W.jsx)(ae,{style:{margin:0,color:Y.defaultFg},children:`Get help from admin copilot`}),(0,W.jsx)(ka,{"aria-hidden":`true`})]}),(0,W.jsx)(Aa,{children:Lo.map(e=>(0,W.jsx)(Na,{children:e},e))})]})}var cs=j,Q={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,linkFg:`#406cc4`,emphasis:`#2f3130`,placeholderFg:`#eae9e8`,visualBorder:`#d8dcde`,green100:`#f0f3e3`},ls=1800,us=110,ds=`cubic-bezier(0.16, 1, 0.3, 1)`,fs=392,ps=f`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,ms=s.section`
  animation: ${ps} 0.55s ${ds} both;
  animation-delay: ${({$index:e=0})=>e*us}ms;
  will-change: transform, opacity;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,hs=s.div`
  display: flex;
  flex-direction: column;
  gap: 48px;
`,gs=s.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,_s=s.div`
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
`,vs=s.div`
  flex-shrink: 0;
  width: 130px;
  height: 111px;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,ys=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,bs=s.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  width: 100%;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
  }
`,xs=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,Ss=s.div`
  display: flex;
  border-bottom: 1px solid ${Q.cardBorder};
`,Cs=s.button`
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
`,ws=s.div`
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
`,Ts=s.div`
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
`,Es=s.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid ${Q.cardBorder};

  &:last-child {
    border-bottom: none;
  }
`,Ds=s.div`
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  max-width: 690px;
`,Os=s(A)`
  && {
    margin: 0;
    color: ${Q.placeholderFg};
    font-size: 12px;
    line-height: 16px;
    letter-spacing: -0.0004px;
  }
`,ks=s.button`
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
`,As=s.div`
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
`,js=[`{More stuff}`,`Trial essentials`];js[0];var Ms=js[1],Ns=[{id:`copilot`,title:`Keep talking to admin copilot`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`workflows`,title:`Personalize workflows`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`channels`,title:`Explore channels`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`help-center`,title:`Customize your help center`,subtitle:`The more content you add, the more your AI agent can answer.`},{id:`ai-tools`,title:`More AI tools`,subtitle:`The more content you add, the more your AI agent can answer.`}];function Ps(){let[e,t]=(0,P.useState)(js[0]);return(0,W.jsxs)(as,{"aria-label":`Launchpad`,children:[(0,W.jsx)(ms,{$index:0,children:(0,W.jsx)(os,{})}),(0,W.jsxs)(hs,{children:[(0,W.jsx)(ms,{$index:1,children:(0,W.jsx)(ss,{})}),(0,W.jsx)(ms,{$index:2,children:(0,W.jsxs)(gs,{children:[(0,W.jsx)(ae,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Team performance`}),(0,W.jsxs)(_s,{children:[(0,W.jsx)(vs,{children:(0,W.jsx)(re,{"aria-hidden":`true`})}),(0,W.jsxs)(ys,{children:[(0,W.jsx)(ne,{isBold:!0,style:{margin:0,color:Q.emphasis,fontSize:`18px`,lineHeight:`24px`},children:`When you start solving tickets, you’ll see performance metrics here`}),(0,W.jsx)(ne,{style:{margin:0,color:Q.descFg},children:`Track first-reply time, resolution speed, and one-touch rates to identify bottlenecks and improve team performance.`})]})]})]})}),(0,W.jsx)(ms,{$index:3,children:(0,W.jsxs)(gs,{children:[(0,W.jsx)(bs,{children:(0,W.jsxs)(xs,{children:[(0,W.jsx)(ae,{tag:`h2`,style:{margin:0,color:Q.defaultFg},children:`Keep exploring`}),(0,W.jsx)(A,{style:{margin:0,color:Q.descFg},children:`Get the most out of your x-day trial`})]})}),(0,W.jsx)(Ss,{role:`tablist`,children:js.map(n=>(0,W.jsx)(Cs,{type:`button`,role:`tab`,"aria-selected":e===n,$active:e===n,onClick:()=>t(n),children:n},n))}),e===Ms?(0,W.jsx)(is,{}):(0,W.jsxs)(ws,{children:[(0,W.jsx)(Ts,{children:Ns.map(e=>(0,W.jsxs)(Es,{children:[(0,W.jsxs)(Ds,{children:[(0,W.jsx)(ne,{style:{margin:0,color:Q.defaultFg},children:e.title}),(0,W.jsx)(Os,{children:e.subtitle})]}),(0,W.jsx)(ks,{type:`button`,"aria-label":`Expand ${e.title}`,children:(0,W.jsx)(ce,{"aria-hidden":`true`})})]},e.id))}),(0,W.jsx)(As,{"aria-hidden":`true`,children:(0,W.jsx)(`img`,{src:Ee,alt:``})})]})]})})]})]})}function Fs(){let[e,t]=(0,P.useState)(!1);return(0,P.useEffect)(()=>{let e=window.setTimeout(()=>t(!0),ls);return()=>window.clearTimeout(e)},[]),e?(0,W.jsx)(Ps,{}):(0,W.jsx)(se,{})}var Is=j,$={titleFg:`#2f3941`,descFg:`#5c6970`,labelFg:`#2f3941`,linkFg:`#1f73b7`,emphasis:`#2f3130`,inputBorder:`#d8dcde`,inputFocusBorder:`#1f73b7`,placeholderFg:`#68737d`,footerBorder:`#e8eaec`,logoFg:`#03363d`,successFg:`#037f52`,spinnerTrack:`rgba(41, 50, 57, 0.16)`,heroGradient:`linear-gradient(138deg, #f5f5f2 2.6%, #afd0ee 56.8%, #4081bc 141.7%)`},Ls=f`
  from { opacity: 0; }
  to { opacity: 1; }
`,Rs=f`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,zs=s.div`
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
`,Bs=s.div`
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
`,Vs=s.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 48%;
  min-width: 0;

  @media (max-width: 860px) {
    flex: 1 1 auto;
  }
`,Hs=s.div`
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
`,Us=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (max-width: 860px) {
    gap: 10px;
  }
`,Ws=s.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${$.titleFg};
`,Gs=s.p`
  margin: 0;
  max-width: 340px;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.descFg};
`,Ks=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
`,qs=s.label`
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.154px;
  color: ${$.labelFg};
`,Js=s.input`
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
`,Ys=s.button`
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
`,Xs=s.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid ${$.footerBorder};
`,Zs=s.button`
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
`,Qs=s.button`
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
`,$s=f`
  0%, 80%, 100% { opacity: 0.28; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`,ec=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 24px;
  height: 24px;
`,tc=s.span`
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
`,nc=s(Xs)`
  gap: 12px;
`,rc=s.div`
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
`,ic=s.div`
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
`,ac=s(ic)`
  display: none;

  @media (max-width: 860px) {
    display: block;
    max-width: none;
    width: 100%;
    max-height: 140px;
    aspect-ratio: 2 / 1;
    border-radius: 12px;
  }
`,oc=s.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`,sc=s.div`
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
`,cc=s.h1`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${Is.black};
`,lc=s.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 21px;
`,uc=f`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,dc=s.li`
  display: flex;
  align-items: center;
  gap: 12px;
  animation: ${uc} 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,fc=s.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 16px;
`,pc=f`
  to { transform: rotate(360deg); }
`,mc=s.span`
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
`,hc=s.span`
  display: inline-flex;
  color: ${$.successFg};

  svg {
    width: 16px;
    height: 16px;
  }
`,gc=s.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: -0.154px;
  color: ${$.titleFg};

  strong {
    font-weight: 700;
  }
`,_c=s.ul`
  list-style: none;
  margin: 4px 0 0;
  padding: 8px 0 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,vc=s.li`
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
`,yc=3e4,bc=[`Commerce agent`,`“Where is my order” agent`,`Returns, refunds, and exchanges`];function xc({onComplete:e}){let t=[`Setting up support channels for your customers`,`Creating views and ticket fields related to your business`,(0,W.jsxs)(W.Fragment,{children:[`Creating starter `,(0,W.jsx)(`strong`,{children:`retail`}),` workflows to automate 35% of your contacts`]})],[n,r]=(0,P.useState)(()=>t.map(()=>`hidden`)),[i,a]=(0,P.useState)(0),o=(0,P.useRef)(e);return(0,P.useEffect)(()=>{o.current=e}),(0,P.useEffect)(()=>{let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=e?800:Tr(yc),i=e?120:Tr(5e3),s=e?20:Tr(400),c=e?640:Tr(26e3),l=s+3*i,u=i;r(t.map(()=>`hidden`)),a(0);let d=[];return t.forEach((e,n)=>{let a=s+n*i,o=n===t.length-1?c:a+i;d.push(setTimeout(()=>{r(e=>{let t=[...e];return t[n]=`loading`,t})},a)),d.push(setTimeout(()=>{r(e=>{let t=[...e];return t[n]=`done`,t})},o))}),bc.forEach((e,t)=>{d.push(setTimeout(()=>{a(e=>Math.max(e,t+1))},l+t*u))}),d.push(setTimeout(()=>{o.current?.()},n)),()=>d.forEach(clearTimeout)},[]),(0,W.jsxs)(sc,{role:`dialog`,"aria-labelledby":`retail-loading-title`,"aria-busy":`true`,children:[(0,W.jsx)(cc,{id:`retail-loading-title`,children:`Setting up your Zendesk trial`}),(0,W.jsx)(lc,{children:t.map((e,t)=>n[t]===`hidden`?null:(0,W.jsxs)(dc,{style:{alignItems:`flex-start`,flexWrap:`wrap`},children:[(0,W.jsx)(fc,{"aria-hidden":`true`,children:n[t]===`done`?(0,W.jsx)(hc,{children:(0,W.jsx)(ve,{})}):(0,W.jsx)(mc,{})}),(0,W.jsxs)(`div`,{children:[(0,W.jsx)(gc,{children:e}),t===2&&i>0&&(0,W.jsx)(_c,{children:bc.slice(0,i).map(e=>(0,W.jsx)(vc,{children:e},e))})]})]},t))})]})}var Sc=5e3;function Cc(){return(0,W.jsxs)(ec,{"aria-hidden":`true`,children:[(0,W.jsx)(tc,{}),(0,W.jsx)(tc,{}),(0,W.jsx)(tc,{})]})}function wc({onComplete:e,onSkip:t}){let[n,r]=(0,P.useState)(`https://www.forgeathletics.com`),[i,a]=(0,P.useState)(`welcome`),[o,s]=(0,P.useState)(!1);(0,P.useEffect)(()=>{if(!o)return;let e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?400:Tr(Sc),t=setTimeout(()=>{s(!1),a(`retail`)},e);return()=>clearTimeout(t)},[o]);let c=()=>{!n.trim()||o||s(!0)};if(i===`loading`)return(0,F.createPortal)((0,W.jsx)(zs,{children:(0,W.jsx)(xc,{onComplete:e})}),document.body);let l=i===`retail`;return(0,F.createPortal)((0,W.jsx)(zs,{children:(0,W.jsxs)(Bs,{role:`dialog`,"aria-labelledby":l?`trial-retail-title`:`trial-welcome-title`,"aria-busy":o,children:[(0,W.jsxs)(Vs,{children:[(0,W.jsx)(Hs,{children:l?(0,W.jsxs)(Us,{children:[(0,W.jsx)(Ws,{id:`trial-retail-title`,children:`Based on your website, your business is in retail. Does this look right?`}),(0,W.jsx)(ac,{children:(0,W.jsx)(oc,{src:ye,alt:`Two people smiling while looking at a phone together`})}),(0,W.jsx)(Gs,{children:`We’ll set you up with best-practice workflows for businesses in your industry.`})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(Us,{children:[(0,W.jsx)(Ws,{id:`trial-welcome-title`,children:`Let’s get your Zendesk ready`}),(0,W.jsx)(ac,{children:(0,W.jsx)(oc,{src:ye,alt:`Two people smiling while looking at a phone together`})}),(0,W.jsx)(Gs,{children:`Just add your website and we’ll customize your trial with tickets and info that match what you do.`})]}),(0,W.jsxs)(Ks,{children:[(0,W.jsx)(qs,{htmlFor:`trial-welcome-url`,children:`Website URL`}),(0,W.jsx)(Js,{id:`trial-welcome-url`,type:`url`,placeholder:`https://www.forgeathletics.com`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),c())},disabled:o,autoFocus:!0}),(0,W.jsx)(Ys,{type:`button`,disabled:o,children:`Add content manually`})]})]})}),l?(0,W.jsxs)(nc,{children:[(0,W.jsx)(Zs,{type:`button`,onClick:t,children:`No, skip retail setup`}),(0,W.jsx)(Qs,{type:`button`,onClick:()=>a(`loading`),children:`Yes, that’s correct`})]}):(0,W.jsxs)(Xs,{children:[(0,W.jsx)(Zs,{type:`button`,onClick:t,disabled:o,children:`Skip`}),(0,W.jsx)(Qs,{type:`button`,onClick:c,$loading:o,disabled:o,"aria-label":o?`Looking up your website`:`Next`,children:o?(0,W.jsx)(Cc,{}):`Next`})]})]}),(0,W.jsx)(rc,{children:(0,W.jsx)(ic,{children:(0,W.jsx)(oc,{src:ye,alt:`Two people smiling while looking at a phone together`})})})]})}),document.body)}var Tc={...n,borderRadii:{...n.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}};function Ec(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var Dc=h`
  #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100vh;
  }
`,Oc=s.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #ffffff;
  position: relative;
  isolation: isolate;
`,kc=s.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
  z-index: 1;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`,Ac=s.div`
  display: flex;
`,jc=s.main`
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
`;function Mc(){let[e,t]=(0,P.useState)(0),[n,r]=(0,P.useState)(`admin-center`),[i,a]=(0,P.useState)(!1),[o,s]=(0,P.useState)(`welcome`),[c,l]=(0,P.useState)(0),[u,d]=(0,P.useState)(!1),[f,p]=(0,P.useState)(0),[m,h]=(0,P.useState)(null),[g,_]=(0,P.useState)(!0),[v,y]=(0,P.useState)(!1),b=(0,P.useRef)(null),x=(0,P.useRef)(null),S=e=>{r(e),t(0),a(!1)},C=()=>{d(!1),s(`launchpad`),l(e=>e+1)},w=()=>{s(`launchpad`),d(!0)},D=()=>{d(!1)},O=()=>{p(e=>e+1),_(!1),y(!0)};(0,P.useLayoutEffect)(()=>{if(!v)return;y(!1);let e=b.current,t=x.current;if(!e||!t||Ec()){d(!1),_(!0);return}let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();h({source:n,target:r}),d(!1)},[v]);let k=(0,P.useCallback)(()=>{h(null),_(!0)},[]);return(0,W.jsxs)(_e,{theme:Tc,children:[(0,W.jsx)(Dc,{}),(0,W.jsxs)(Oc,{children:[(0,W.jsx)(E,{currentProduct:n,onProductChange:S}),(0,W.jsxs)(kc,{children:[(0,W.jsxs)(Ac,{children:[(0,W.jsx)(T,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,W.jsx)(ee,{}),n===`ai-agents`&&i&&(0,W.jsx)(fe,{})]}),(0,W.jsx)(jc,{children:(()=>{switch(o){case`welcome`:return(0,W.jsx)(wc,{onComplete:w,onSkip:C},c);case`post-trial`:return(0,W.jsx)(Fs,{},c);default:return(0,W.jsx)(ns,{dropInKey:f,topSectionReady:g,firstSlotRef:x,welcomeActive:u},c)}})()})]}),u&&(0,W.jsx)(me,{onClose:D,onComplete:O,cardRef:b,doneCard:ts,doneWidth:732}),m&&(0,W.jsx)(ue,{source:m.source,target:m.target,onDone:k,children:(0,W.jsx)(ts,{})})]})]})}export{wr as n,Mc as t};