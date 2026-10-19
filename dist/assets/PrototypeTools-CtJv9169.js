import{C as e,D as t,E as n,S as r,a as i,k as a,x as o}from"./StyledButton-BWdti6YB.js";import{t as s}from"./ThemeProvider-BE3cjdb4.js";import{t as c}from"./Button-5q8dCiGW.js";import{a as l,i as ee,n as te,r as u,t as d}from"./prototypeCatalog-DolyzOJ7.js";var f=a(t(),1),ne=a(n(),1),p=`https://script.google.com/macros/s/AKfycbyNNMaQDZsSarR3hf_uB0m5pOAlvBI9zQEJ1feDd_Y99cTlUhk7eAvjgJCWlnmFYVE-gg/exec`,m=`trial-launchpad-reviewer-id`,h=!!p;function g(){let e=localStorage.getItem(m);return e||(e=crypto.randomUUID(),localStorage.setItem(m,e)),e}async function _(e){if(!e.ok)throw Error(`Comments could not be reached.`);let t=await e.json();if(t.ok===!1)throw Error(t.error||`Comments could not be saved.`);return t}async function v({routeKey:e,stateKey:t}){let n=new URL(p);return n.searchParams.set(`route_key`,e),n.searchParams.set(`state_key`,t),n.searchParams.set(`user_id`,g()),(await _(await fetch(n))).comments||[]}async function y(e){return _(await fetch(p,{method:`POST`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify({...e,user_id:g()})}))}function b(e=``){return new URLSearchParams(e).get(`prototype`)===`1`}function re(e=``){return b(e)&&new URLSearchParams(e).get(`comments`)===`1`}function ie(e,t,n=!0){return n?!!(t&&e.user_id===t):e.user_id===`local`}function ae(e,t={}){let{querySelector:n=()=>null,viewportWidth:r=0,viewportHeight:i=0}=t;if(e.target_selector)try{let t=n(e.target_selector);if(t){let n=t.getBoundingClientRect();return{x:n.left+n.width*e.anchor_x,y:n.top+n.height*e.anchor_y}}}catch{}return{x:r*e.viewport_x,y:i*e.viewport_y}}var x=i(),S=2147483e3,C=`trial-launchpad-prototype-comments`,w=`trial-launchpad-reviewer-name`,T=15e3,oe=o`
  [data-prototype-tools] {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
`,se=e.aside`
  position: fixed;
  z-index: ${S};
  left: 50%;
  bottom: 20px;
  transform: translateX(-50%);
  box-sizing: border-box;
  width: ${({$open:e})=>e?`320px`:`auto`};
  padding: ${({$open:e})=>e?`12px`:`6px`};
  border: 1px solid #d8dcde;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 12px 32px rgba(10, 13, 14, 0.2);
  color: #2f3130;

  @media (max-width: 600px) {
    right: 12px;
    bottom: 12px;
    left: 12px;
    transform: none;
    width: ${({$open:e})=>`auto`};
  }
`,ce=e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`,E=e.strong`
  font-size: 13px;
  line-height: 20px;
`,D=e.button`
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: ${({$active:e})=>e?`#1f2120`:`#f4f5f5`};
  color: ${({$active:e})=>e?`#fff`:`#2f3130`};
  font: inherit;
  font-size: 16px;
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid rgba(31, 115, 183, 0.38);
    outline-offset: 2px;
  }
`,le=e.div`
  display: grid;
  gap: 10px;
  margin-top: 10px;
`,O=e.label`
  display: grid;
  gap: 4px;
  font-size: 11px;
  line-height: 16px;
  font-weight: 600;
  color: #646864;
`,k=e.select`
  width: 100%;
  height: 36px;
  box-sizing: border-box;
  padding: 0 32px 0 10px;
  border: 1px solid #c2c8cc;
  border-radius: 8px;
  background: #fff;
  color: #2f3130;
  font: inherit;
  font-size: 13px;

  &:focus {
    outline: 2px solid #1f73b7;
    outline-offset: -1px;
  }
`,A=e.div`
  display: flex;
  align-items: center;
  gap: 6px;

  > * {
    flex: 1;
  }
`,j=e.button`
  min-height: 34px;
  padding: 7px 10px;
  border: 1px solid ${({$primary:e})=>e?`#1f2120`:`#c2c8cc`};
  border-radius: 8px;
  background: ${({$primary:e,$active:t})=>e||t?`#1f2120`:`#fff`};
  color: ${({$primary:e,$active:t})=>e||t?`#fff`:`#2f3130`};
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    cursor: default;
    opacity: 0.45;
  }

  &:focus-visible {
    outline: 3px solid rgba(31, 115, 183, 0.38);
    outline-offset: 2px;
  }
`,M=e.p`
  margin: 0;
  font-size: 11px;
  line-height: 16px;
  color: ${({$error:e})=>e?`#b01600`:`#646864`};
`,ue=o`
  ${({$on:e})=>e&&r`
      body,
      body * {
        cursor: crosshair !important;
      }

      [data-prototype-tools],
      [data-prototype-tools] * {
        cursor: default !important;
      }
    `}
`,de=e.button`
  position: fixed;
  z-index: ${S-2};
  left: ${({$x:e})=>`${e}px`};
  top: ${({$y:e})=>`${e}px`};
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  transform: translate(-50%, -50%);
  border: 2px solid #fff;
  border-radius: 50%;
  background: #6929c4;
  box-shadow: 0 4px 12px rgba(10, 13, 14, 0.24);
  color: #fff;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
`,fe=e.form`
  position: fixed;
  z-index: ${2147483001};
  left: ${({$x:e})=>`${e}px`};
  top: ${({$y:e})=>`${e}px`};
  width: min(320px, calc(100vw - 32px));
  box-sizing: border-box;
  padding: 14px;
  border: 1px solid #d8dcde;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 12px 32px rgba(10, 13, 14, 0.24);
`,pe=e.input`
  width: 100%;
  height: 36px;
  box-sizing: border-box;
  margin-top: 4px;
  padding: 8px 10px;
  border: 1px solid #c2c8cc;
  border-radius: 8px;
  font: inherit;
  font-size: 13px;
`,N=e.textarea`
  width: 100%;
  min-height: 88px;
  box-sizing: border-box;
  margin-top: 10px;
  padding: 10px;
  border: 1px solid #c2c8cc;
  border-radius: 8px;
  color: #2f3130;
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  resize: vertical;
`,P=e.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 10px;
`,me=e.aside`
  position: fixed;
  z-index: ${S};
  top: 20px;
  right: 20px;
  bottom: 86px;
  width: min(360px, calc(100vw - 40px));
  box-sizing: border-box;
  padding: 16px;
  overflow: auto;
  border: 1px solid #d8dcde;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 12px 32px rgba(10, 13, 14, 0.2);
  color: #2f3130;
`,he=e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
`,F=e.article`
  padding: 12px 0;
  border-top: 1px solid #e9ebed;

  &:first-of-type {
    border-top: 0;
  }
`,I=e.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
  color: #646864;
  font-size: 11px;
  line-height: 16px;
`,L=e.p`
  margin: 6px 0 0;
  color: #2f3130;
  font-size: 13px;
  line-height: 18px;
  white-space: pre-wrap;
`;function ge(e){if(!e||e===document.body)return`body`;if(e.id)return`#${CSS.escape(e.id)}`;let t=e.getAttribute(`aria-label`);if(t)return`${e.tagName.toLowerCase()}[aria-label="${CSS.escape(t)}"]`;let n=[],r=e;for(;r&&r!==document.body&&n.length<5;){let e=r.tagName.toLowerCase(),t=[...r.parentElement.children].filter(e=>e.tagName===r.tagName);n.unshift(`${e}:nth-of-type(${t.indexOf(r)+1})`),r=r.parentElement}return n.join(` > `)}function R(){try{return JSON.parse(localStorage.getItem(C)||`[]`)}catch{return[]}}function _e(e,t){let[n,r]=(0,f.useState)([]),[i,a]=(0,f.useState)(null),[o,s]=(0,f.useState)(``),c=(0,f.useCallback)(async()=>{if(e){if(!h){r(R().filter(e=>e.route_key===t.routeKey&&e.state_key===t.stateKey));return}try{let e=g();a({id:e});let n=await v({routeKey:t.routeKey,stateKey:t.stateKey});r(n.map(t=>({...t,user_id:t.owned?e:null}))),s(``)}catch(e){s(e.message||`Comments could not load.`)}}},[t.routeKey,t.stateKey,e]);return(0,f.useEffect)(()=>{if(c(),!e||!h)return;let t=window.setInterval(c,T);return()=>window.clearInterval(t)},[e,c]),{comments:n,create:async e=>{if(!h){let t=[...R(),{...e,id:crypto.randomUUID(),created_at:new Date().toISOString(),user_id:`local`}];localStorage.setItem(C,JSON.stringify(t)),await c();return}await y({action:`create`,comment:{...e,page_url:window.location.href}}),await c()},update:async(e,t)=>{if(!h){let n=R().map(n=>n.id===e.id?{...n,body:t,updated_at:new Date().toISOString()}:n);localStorage.setItem(C,JSON.stringify(n)),await c();return}await y({action:`update`,id:e.id,body:t}),await c()},remove:async e=>{if(!h){localStorage.setItem(C,JSON.stringify(R().filter(t=>t.id!==e.id))),await c();return}await y({action:`delete`,id:e.id}),await c()},user:i,error:o}}function z(){let e=b(window.location.search),[t,n]=(0,f.useState)(!0),[r,i]=(0,f.useState)(re(window.location.search)),[a,o]=(0,f.useState)(!1),[p,m]=(0,f.useState)(null),[g,_]=(0,f.useState)(()=>localStorage.getItem(w)||``),[v,y]=(0,f.useState)(``),[S,C]=(0,f.useState)(!1),[T,R]=(0,f.useState)(``),[z,B]=(0,f.useState)(null),[V,H]=(0,f.useState)(``),[,ve]=(0,f.useState)(0),U=(0,f.useMemo)(()=>ee(),[]),W=U.route,[G,ye]=(0,f.useState)(()=>l(W)),K=u(),{comments:q,create:be,update:xe,remove:Se,user:Ce,error:J}=_e(e,K);if((0,f.useEffect)(()=>{let e=()=>ye(l(W));return window.addEventListener(`prototype:screen`,e),window.addEventListener(`popstate`,e),()=>{window.removeEventListener(`prototype:screen`,e),window.removeEventListener(`popstate`,e)}},[W]),(0,f.useEffect)(()=>{if(!e)return;let t=()=>ve(e=>e+1);return window.addEventListener(`resize`,t),window.addEventListener(`scroll`,t,!0),()=>{window.removeEventListener(`resize`,t),window.removeEventListener(`scroll`,t,!0)}},[e]),(0,f.useEffect)(()=>{if(!e||!r)return;let t=e=>{if(e.target.closest(`[data-prototype-tools]`))return;e.preventDefault(),e.stopPropagation();let t=e.target,n=t.getBoundingClientRect();m({x:Math.min(e.clientX+12,window.innerWidth-336),y:Math.min(e.clientY+12,window.innerHeight-250),target_selector:ge(t),target_text:String(t.innerText||t.getAttribute(`aria-label`)||``).trim().slice(0,160),anchor_x:n.width?(e.clientX-n.left)/n.width:.5,anchor_y:n.height?(e.clientY-n.top)/n.height:.5,viewport_x:e.clientX/window.innerWidth,viewport_y:e.clientY/window.innerHeight})};return document.addEventListener(`click`,t,!0),()=>document.removeEventListener(`click`,t,!0)},[r,e]),!e)return null;let Y=(e,t=null)=>{window.location.assign(te(e,t,{basePath:U.basePath,prototype:!0,comments:r}))},X=W.states?.findIndex(e=>e.id===G?.id)??-1,Z=X>0?W.states[X-1]:null,Q=X>=0&&X<(W.states?.length||0)-1?W.states[X+1]:null,$=async e=>{let t=new URL(window.location.href);e?t.searchParams.set(`prototype`,`1`):(t.searchParams.delete(`prototype`),t.searchParams.delete(`comments`)),await navigator.clipboard.writeText(t.href),R(e?`Review link copied`:`Clean link copied`),window.setTimeout(()=>R(``),1800)};return(0,ne.createPortal)((0,x.jsxs)(s,{children:[(0,x.jsx)(oe,{}),(0,x.jsx)(ue,{$on:r}),(0,x.jsxs)(`div`,{"data-prototype-tools":!0,children:[(r||a?q:[]).map((e,t)=>{let n=ae(e,{querySelector:e=>document.querySelector(e),viewportWidth:window.innerWidth,viewportHeight:window.innerHeight});return(0,x.jsx)(de,{$x:n.x,$y:n.y,onClick:()=>o(!0),"aria-label":`Open comment ${t+1}`,children:t+1},e.id)}),p?(0,x.jsxs)(fe,{$x:p.x,$y:p.y,onSubmit:async e=>{if(e.preventDefault(),!(!g.trim()||!v.trim()||!p)){C(!0);try{localStorage.setItem(w,g.trim()),await be({route_key:K.routeKey,state_key:K.stateKey,author_name:g.trim(),body:v.trim(),...p}),y(``),m(null),o(!0)}catch(e){R(e.message||`Comment could not be saved.`)}finally{C(!1)}}},children:[(0,x.jsx)(E,{children:`Add comment`}),(0,x.jsx)(pe,{value:g,onChange:e=>_(e.target.value),placeholder:`Your name`,"aria-label":`Your name`,autoFocus:!g}),(0,x.jsx)(N,{value:v,onChange:e=>y(e.target.value),placeholder:`Write a comment`,"aria-label":`Comment`,autoFocus:!!g}),(0,x.jsxs)(P,{children:[(0,x.jsx)(c,{size:`small`,isBasic:!0,onClick:()=>m(null),type:`button`,children:`Cancel`}),(0,x.jsx)(c,{type:`submit`,size:`small`,isPrimary:!0,disabled:S||!g.trim()||!v.trim(),children:`Add comment`})]})]}):null,a?(0,x.jsxs)(me,{"aria-label":`Prototype comments`,children:[(0,x.jsxs)(he,{children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(E,{children:`Comments`}),(0,x.jsxs)(M,{children:[W.label,G?` · ${G.label}`:``]})]}),(0,x.jsx)(D,{onClick:()=>o(!1),"aria-label":`Hide comments`,children:`×`})]}),h?null:(0,x.jsx)(M,{$error:!0,children:`Shared storage isn't configured. Comments on this device are saved locally.`}),J?(0,x.jsx)(M,{$error:!0,children:J}):null,q.length?null:(0,x.jsx)(M,{children:`No comments on this screen.`}),q.map((e,t)=>(0,x.jsxs)(F,{children:[(0,x.jsxs)(I,{children:[(0,x.jsxs)(`span`,{children:[t+1,`. `,e.author_name]}),(0,x.jsx)(`time`,{children:new Date(e.created_at).toLocaleString()})]}),e.target_text?(0,x.jsx)(M,{children:e.target_text}):null,z===e.id?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(N,{value:V,onChange:e=>H(e.target.value),"aria-label":`Edit comment`}),(0,x.jsxs)(P,{children:[(0,x.jsx)(c,{size:`small`,isBasic:!0,onClick:()=>B(null),children:`Cancel`}),(0,x.jsx)(c,{size:`small`,isPrimary:!0,onClick:async()=>{try{await xe(e,V.trim()),B(null)}catch(e){R(e.message||`Comment could not be saved.`)}},disabled:!V.trim(),children:`Save comment`})]})]}):(0,x.jsx)(L,{children:e.body}),ie(e,Ce?.id,h)?(0,x.jsxs)(A,{children:[(0,x.jsx)(c,{size:`small`,isLink:!0,onClick:()=>{B(e.id),H(e.body)},children:`Edit`}),(0,x.jsx)(c,{size:`small`,isLink:!0,onClick:()=>Se(e).catch(e=>R(e.message||`Comment could not be deleted.`)),children:`Delete`})]}):null]},e.id))]}):null,(0,x.jsxs)(se,{$open:t,"aria-label":`Prototype controls`,children:[(0,x.jsxs)(ce,{children:[t?(0,x.jsx)(E,{children:`Prototype controls`}):null,(0,x.jsx)(D,{type:`button`,$active:t,onClick:()=>n(e=>!e),"aria-expanded":t,"aria-label":t?`Collapse prototype controls`:`Expand prototype controls`,children:t?`−`:`P`})]}),t?(0,x.jsxs)(le,{children:[(0,x.jsxs)(O,{children:[`Version`,(0,x.jsx)(k,{value:W.id,onChange:e=>Y(d.find(t=>t.id===e.target.value)),children:d.map(e=>(0,x.jsx)(`option`,{value:e.id,children:e.label},e.id))})]}),W.states?.length?(0,x.jsxs)(O,{children:[`Screen`,(0,x.jsx)(k,{value:G?.id,onChange:e=>Y(W,W.states.find(t=>t.id===e.target.value)),children:W.states.map(e=>(0,x.jsx)(`option`,{value:e.id,children:e.label},e.id))})]}):null,(0,x.jsxs)(A,{children:[(0,x.jsx)(j,{disabled:!Z,onClick:()=>Y(W,Z),children:`Back`}),(0,x.jsx)(j,{onClick:()=>window.location.reload(),children:`Replay`}),(0,x.jsx)(j,{disabled:!Q,onClick:()=>Y(W,Q),children:`Next`})]}),(0,x.jsxs)(A,{children:[(0,x.jsx)(j,{$active:r,onClick:()=>{r&&m(null),i(e=>!e)},children:r?`Stop commenting`:`Add comment`}),(0,x.jsxs)(j,{onClick:()=>o(e=>!e),children:[`Comments (`,q.length,`)`]})]}),(0,x.jsxs)(A,{children:[(0,x.jsx)(j,{onClick:()=>$(!1),children:`Copy clean link`}),(0,x.jsx)(j,{$primary:!0,onClick:()=>$(!0),children:`Copy review link`})]}),T?(0,x.jsx)(M,{children:T}):null]}):null]})]})]}),document.body)}function B(){return typeof window>`u`?null:(0,x.jsx)(z,{})}export{B as PrototypeTools,B as default};