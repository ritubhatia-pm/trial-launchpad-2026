import{A as e,E as t,M as n,T as r,j as i,s as a,w as o}from"./PrototypeToolsGate-Czi97Swa.js";import{t as s}from"./ThemeProvider-CWQ0Jfpd.js";import{t as c}from"./Button-Bh98t9eF.js";import{a as l,i as ee,n as te,r as ne,t as u}from"./prototypeCatalog-B5iG7MGX.js";var d=n(i(),1),re=n(e(),1),f=`https://script.google.com/macros/s/AKfycbyNNMaQDZsSarR3hf_uB0m5pOAlvBI9zQEJ1feDd_Y99cTlUhk7eAvjgJCWlnmFYVE-gg/exec`,p=`trial-launchpad-reviewer-id`,m=!!f;function h(){let e=localStorage.getItem(p);return e||(e=crypto.randomUUID(),localStorage.setItem(p,e)),e}async function g(e){if(!e.ok)throw Error(`Comments could not be reached.`);let t=await e.json();if(t.ok===!1)throw Error(t.error||`Comments could not be saved.`);return t}async function _({routeKey:e,stateKey:t}){let n=new URL(f);return n.searchParams.set(`route_key`,e),n.searchParams.set(`state_key`,t),n.searchParams.set(`user_id`,h()),(await g(await fetch(n))).comments||[]}async function v(e){return g(await fetch(f,{method:`POST`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify({...e,user_id:h()})}))}function y(e=``){return new URLSearchParams(e).get(`prototype`)===`1`}function ie(e=``){return y(e)&&new URLSearchParams(e).get(`comments`)===`1`}function ae(e,t,n=!0){return n?!!(t&&e.user_id===t):e.user_id===`local`}function oe(e,t={}){let{querySelector:n=()=>null,viewportWidth:r=0,viewportHeight:i=0}=t;if(e.target_selector)try{let t=n(e.target_selector);if(t){let n=t.getBoundingClientRect();return{x:n.left+n.width*e.anchor_x,y:n.top+n.height*e.anchor_y}}}catch{}return{x:r*e.viewport_x,y:i*e.viewport_y}}var b=a(),x=2147483e3,S=`trial-launchpad-prototype-comments`,C=`trial-launchpad-reviewer-name`,w=15e3,se=o`
  [data-prototype-tools] {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
`,ce=t.aside`
  position: fixed;
  z-index: ${x};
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
`,le=t.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`,T=t.strong`
  font-size: 13px;
  line-height: 20px;
`,E=t.button`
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
`,ue=t.div`
  display: grid;
  gap: 10px;
  margin-top: 10px;
`,D=t.label`
  display: grid;
  gap: 4px;
  font-size: 11px;
  line-height: 16px;
  font-weight: 600;
  color: #646864;
`,O=t.select`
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
`,k=t.div`
  display: flex;
  align-items: center;
  gap: 6px;

  > * {
    flex: 1;
  }
`,A=t.button`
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
`,j=t.p`
  margin: 0;
  font-size: 11px;
  line-height: 16px;
  color: ${({$error:e})=>e?`#b01600`:`#646864`};
`,de=o`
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
`,fe=t.button`
  position: fixed;
  z-index: ${2147482998};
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
`,pe=t.form`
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
`,me=t.input`
  width: 100%;
  height: 36px;
  box-sizing: border-box;
  margin-top: 4px;
  padding: 8px 10px;
  border: 1px solid #c2c8cc;
  border-radius: 8px;
  font: inherit;
  font-size: 13px;
`,M=t.textarea`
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
`,N=t.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 10px;
`,he=t.aside`
  position: fixed;
  z-index: ${x};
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
`,ge=t.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
`,P=t.article`
  padding: 12px 0;
  border-top: 1px solid #e9ebed;

  &:first-of-type {
    border-top: 0;
  }
`,F=t.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
  color: #646864;
  font-size: 11px;
  line-height: 16px;
`,I=t.p`
  margin: 6px 0 0;
  color: #2f3130;
  font-size: 13px;
  line-height: 18px;
  white-space: pre-wrap;
`;function _e(e){if(!e||e===document.body)return`body`;if(e.id)return`#${CSS.escape(e.id)}`;let t=e.getAttribute(`aria-label`);if(t)return`${e.tagName.toLowerCase()}[aria-label="${CSS.escape(t)}"]`;let n=[],r=e;for(;r&&r!==document.body&&n.length<5;){let e=r.tagName.toLowerCase(),t=[...r.parentElement.children].filter(e=>e.tagName===r.tagName);n.unshift(`${e}:nth-of-type(${t.indexOf(r)+1})`),r=r.parentElement}return n.join(` > `)}function L(){try{return JSON.parse(localStorage.getItem(S)||`[]`)}catch{return[]}}function ve(e,t){let[n,r]=(0,d.useState)([]),[i,a]=(0,d.useState)(null),[o,s]=(0,d.useState)(``),c=(0,d.useCallback)(async()=>{if(e){if(!m)r(L().filter(e=>e.route_key===t.routeKey&&e.state_key===t.stateKey));else try{let e=h();a({id:e});let n=await _({routeKey:t.routeKey,stateKey:t.stateKey});r(n.map(t=>({...t,user_id:t.owned?e:null}))),s(``)}catch(e){s(e.message||`Comments could not load.`)}}},[t.routeKey,t.stateKey,e]);return(0,d.useEffect)(()=>{if(c(),!e||!m)return;let t=window.setInterval(c,w);return()=>window.clearInterval(t)},[e,c]),{comments:n,create:async e=>{if(m)await v({action:`create`,comment:{...e,page_url:window.location.href}}),await c();else{let t=[...L(),{...e,id:crypto.randomUUID(),created_at:new Date().toISOString(),user_id:`local`}];localStorage.setItem(S,JSON.stringify(t)),await c()}},update:async(e,t)=>{if(m)await v({action:`update`,id:e.id,body:t}),await c();else{let n=L().map(n=>n.id===e.id?{...n,body:t,updated_at:new Date().toISOString()}:n);localStorage.setItem(S,JSON.stringify(n)),await c()}},remove:async e=>{m?(await v({action:`delete`,id:e.id}),await c()):(localStorage.setItem(S,JSON.stringify(L().filter(t=>t.id!==e.id))),await c())},user:i,error:o}}function R(){let e=y(window.location.search),[t,n]=(0,d.useState)(!0),[r,i]=(0,d.useState)(ie(window.location.search)),[a,o]=(0,d.useState)(!1),[f,p]=(0,d.useState)(null),[h,g]=(0,d.useState)(()=>localStorage.getItem(C)||``),[_,v]=(0,d.useState)(``),[x,S]=(0,d.useState)(!1),[w,L]=(0,d.useState)(``),[R,z]=(0,d.useState)(null),[B,V]=(0,d.useState)(``),[,ye]=(0,d.useState)(0),H=(0,d.useMemo)(()=>ee(),[]),U=H.route,[W,be]=(0,d.useState)(()=>l(U)),G=ne(),{comments:K,create:xe,update:Se,remove:Ce,user:q,error:J}=ve(e,G);if((0,d.useEffect)(()=>{let e=()=>be(l(U));return window.addEventListener(`prototype:screen`,e),window.addEventListener(`popstate`,e),()=>{window.removeEventListener(`prototype:screen`,e),window.removeEventListener(`popstate`,e)}},[U]),(0,d.useEffect)(()=>{if(!e)return;let t=()=>ye(e=>e+1);return window.addEventListener(`resize`,t),window.addEventListener(`scroll`,t,!0),()=>{window.removeEventListener(`resize`,t),window.removeEventListener(`scroll`,t,!0)}},[e]),(0,d.useEffect)(()=>{if(!e||!r)return;let t=e=>{if(e.target.closest(`[data-prototype-tools]`))return;e.preventDefault(),e.stopPropagation();let t=e.target,n=t.getBoundingClientRect();p({x:Math.min(e.clientX+12,window.innerWidth-336),y:Math.min(e.clientY+12,window.innerHeight-250),target_selector:_e(t),target_text:String(t.innerText||t.getAttribute(`aria-label`)||``).trim().slice(0,160),anchor_x:n.width?(e.clientX-n.left)/n.width:.5,anchor_y:n.height?(e.clientY-n.top)/n.height:.5,viewport_x:e.clientX/window.innerWidth,viewport_y:e.clientY/window.innerHeight})};return document.addEventListener(`click`,t,!0),()=>document.removeEventListener(`click`,t,!0)},[r,e]),!e)return null;let Y=(e,t=null)=>{window.location.assign(te(e,t,{basePath:H.basePath,prototype:!0,comments:r}))},X=U.states?.findIndex(e=>e.id===W?.id)??-1,Z=X>0?U.states[X-1]:null,Q=X>=0&&X<(U.states?.length||0)-1?U.states[X+1]:null,$=async e=>{let t=new URL(window.location.href);e?t.searchParams.set(`prototype`,`1`):(t.searchParams.delete(`prototype`),t.searchParams.delete(`comments`)),await navigator.clipboard.writeText(t.href),L(e?`Review link copied`:`Clean link copied`),window.setTimeout(()=>L(``),1800)};return(0,re.createPortal)((0,b.jsxs)(s,{children:[(0,b.jsx)(se,{}),(0,b.jsx)(de,{$on:r}),(0,b.jsxs)(`div`,{"data-prototype-tools":!0,children:[(r||a?K:[]).map((e,t)=>{let n=oe(e,{querySelector:e=>document.querySelector(e),viewportWidth:window.innerWidth,viewportHeight:window.innerHeight});return(0,b.jsx)(fe,{$x:n.x,$y:n.y,onClick:()=>o(!0),"aria-label":`Open comment ${t+1}`,children:t+1},e.id)}),f?(0,b.jsxs)(pe,{$x:f.x,$y:f.y,onSubmit:async e=>{if(e.preventDefault(),h.trim()&&_.trim()&&f){S(!0);try{localStorage.setItem(C,h.trim()),await xe({route_key:G.routeKey,state_key:G.stateKey,author_name:h.trim(),body:_.trim(),...f}),v(``),p(null),o(!0)}catch(e){L(e.message||`Comment could not be saved.`)}finally{S(!1)}}},children:[(0,b.jsx)(T,{children:`Add comment`}),(0,b.jsx)(me,{value:h,onChange:e=>g(e.target.value),placeholder:`Your name`,"aria-label":`Your name`,autoFocus:!h}),(0,b.jsx)(M,{value:_,onChange:e=>v(e.target.value),placeholder:`Write a comment`,"aria-label":`Comment`,autoFocus:!!h}),(0,b.jsxs)(N,{children:[(0,b.jsx)(c,{size:`small`,isBasic:!0,onClick:()=>p(null),type:`button`,children:`Cancel`}),(0,b.jsx)(c,{type:`submit`,size:`small`,isPrimary:!0,disabled:x||!h.trim()||!_.trim(),children:`Add comment`})]})]}):null,a?(0,b.jsxs)(he,{"aria-label":`Prototype comments`,children:[(0,b.jsxs)(ge,{children:[(0,b.jsxs)(`div`,{children:[(0,b.jsx)(T,{children:`Comments`}),(0,b.jsxs)(j,{children:[U.label,W?` · ${W.label}`:``]})]}),(0,b.jsx)(E,{onClick:()=>o(!1),"aria-label":`Hide comments`,children:`×`})]}),m?null:(0,b.jsx)(j,{$error:!0,children:`Shared storage isn't configured. Comments on this device are saved locally.`}),J?(0,b.jsx)(j,{$error:!0,children:J}):null,K.length?null:(0,b.jsx)(j,{children:`No comments on this screen.`}),K.map((e,t)=>(0,b.jsxs)(P,{children:[(0,b.jsxs)(F,{children:[(0,b.jsxs)(`span`,{children:[t+1,`. `,e.author_name]}),(0,b.jsx)(`time`,{children:new Date(e.created_at).toLocaleString()})]}),e.target_text?(0,b.jsx)(j,{children:e.target_text}):null,R===e.id?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(M,{value:B,onChange:e=>V(e.target.value),"aria-label":`Edit comment`}),(0,b.jsxs)(N,{children:[(0,b.jsx)(c,{size:`small`,isBasic:!0,onClick:()=>z(null),children:`Cancel`}),(0,b.jsx)(c,{size:`small`,isPrimary:!0,onClick:async()=>{try{await Se(e,B.trim()),z(null)}catch(e){L(e.message||`Comment could not be saved.`)}},disabled:!B.trim(),children:`Save comment`})]})]}):(0,b.jsx)(I,{children:e.body}),ae(e,q?.id,m)?(0,b.jsxs)(k,{children:[(0,b.jsx)(c,{size:`small`,isLink:!0,onClick:()=>{z(e.id),V(e.body)},children:`Edit`}),(0,b.jsx)(c,{size:`small`,isLink:!0,onClick:()=>Ce(e).catch(e=>L(e.message||`Comment could not be deleted.`)),children:`Delete`})]}):null]},e.id))]}):null,(0,b.jsxs)(ce,{$open:t,"aria-label":`Prototype controls`,children:[(0,b.jsxs)(le,{children:[t?(0,b.jsx)(T,{children:`Prototype controls`}):null,(0,b.jsx)(E,{type:`button`,$active:t,onClick:()=>n(e=>!e),"aria-expanded":t,"aria-label":t?`Collapse prototype controls`:`Expand prototype controls`,children:t?`−`:`P`})]}),t?(0,b.jsxs)(ue,{children:[(0,b.jsxs)(D,{children:[`Version`,(0,b.jsx)(O,{value:U.id,onChange:e=>Y(u.find(t=>t.id===e.target.value)),children:u.map(e=>(0,b.jsx)(`option`,{value:e.id,children:e.label},e.id))})]}),U.states?.length?(0,b.jsxs)(D,{children:[`Screen`,(0,b.jsx)(O,{value:W?.id,onChange:e=>Y(U,U.states.find(t=>t.id===e.target.value)),children:U.states.map(e=>(0,b.jsx)(`option`,{value:e.id,children:e.label},e.id))})]}):null,(0,b.jsxs)(k,{children:[(0,b.jsx)(A,{disabled:!Z,onClick:()=>Y(U,Z),children:`Back`}),(0,b.jsx)(A,{onClick:()=>window.location.reload(),children:`Replay`}),(0,b.jsx)(A,{disabled:!Q,onClick:()=>Y(U,Q),children:`Next`})]}),(0,b.jsxs)(k,{children:[(0,b.jsx)(A,{$active:r,onClick:()=>{r&&p(null),i(e=>!e)},children:r?`Stop commenting`:`Add comment`}),(0,b.jsxs)(A,{onClick:()=>o(e=>!e),children:[`Comments (`,K.length,`)`]})]}),(0,b.jsxs)(k,{children:[(0,b.jsx)(A,{onClick:()=>$(!1),children:`Copy clean link`}),(0,b.jsx)(A,{$primary:!0,onClick:()=>$(!0),children:`Copy review link`})]}),w?(0,b.jsx)(j,{children:w}):null]}):null]})]})]}),document.body)}function z(){return typeof window>`u`?null:(0,b.jsx)(R,{})}export{z as PrototypeTools,z as default};