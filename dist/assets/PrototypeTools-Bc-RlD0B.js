import{A as e,C as t,D as n,O as r,S as i,a,w as o}from"./StyledButton-DxG7bmeN.js";import{a as s}from"./StyledHint-Y9o0U93z.js";import{a as c,i as ee,n as te,r as ne,t as l}from"./prototypeCatalog-DzbCuSpF.js";import{t as re}from"./ThemeProvider-DRZprEAa.js";var u=e(r(),1),ie=e(n(),1),d=void 0,f=`trial-launchpad-reviewer-id`,p=!1;function m(){let e=localStorage.getItem(f);return e||(e=crypto.randomUUID(),localStorage.setItem(f,e)),e}async function h(e){if(!e.ok)throw Error(`Comments could not be reached.`);let t=await e.json();if(t.ok===!1)throw Error(t.error||`Comments could not be saved.`);return t}async function g(e){return h(await fetch(d,{method:`POST`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify({...e,user_id:m()})}))}function _(e=``){return new URLSearchParams(e).get(`prototype`)===`1`}function ae(e=``){return _(e)&&new URLSearchParams(e).get(`comments`)===`1`}function v(e,t,n=!0){return n?!!(t&&e.user_id===t):e.user_id===`local`}function oe(e,t={}){let{querySelector:n=()=>null,viewportWidth:r=0,viewportHeight:i=0}=t;if(e.target_selector)try{let t=n(e.target_selector);if(t){let n=t.getBoundingClientRect();return{x:n.left+n.width*e.anchor_x,y:n.top+n.height*e.anchor_y}}}catch{}return{x:r*e.viewport_x,y:i*e.viewport_y}}var y=a(),b=2147483e3,x=`trial-launchpad-prototype-comments`,S=`trial-launchpad-reviewer-name`,se=i`
  [data-prototype-tools] {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
`,ce=o.aside`
  position: fixed;
  z-index: ${b};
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
`,le=o.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`,C=o.strong`
  font-size: 13px;
  line-height: 20px;
`,w=o.button`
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
`,ue=o.div`
  display: grid;
  gap: 10px;
  margin-top: 10px;
`,T=o.label`
  display: grid;
  gap: 4px;
  font-size: 11px;
  line-height: 16px;
  font-weight: 600;
  color: #646864;
`,E=o.select`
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
`,D=o.div`
  display: flex;
  align-items: center;
  gap: 6px;

  > * {
    flex: 1;
  }
`,O=o.button`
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
`,k=o.p`
  margin: 0;
  font-size: 11px;
  line-height: 16px;
  color: ${({$error:e})=>e?`#b01600`:`#646864`};
`,de=i`
  ${({$on:e})=>e&&t`
      body,
      body * {
        cursor: crosshair !important;
      }

      [data-prototype-tools],
      [data-prototype-tools] * {
        cursor: default !important;
      }
    `}
`,fe=o.button`
  position: fixed;
  z-index: ${b-2};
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
`,pe=o.form`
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
`,me=o.input`
  width: 100%;
  height: 36px;
  box-sizing: border-box;
  margin-top: 4px;
  padding: 8px 10px;
  border: 1px solid #c2c8cc;
  border-radius: 8px;
  font: inherit;
  font-size: 13px;
`,A=o.textarea`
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
`,j=o.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 10px;
`,M=o.aside`
  position: fixed;
  z-index: ${b};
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
`,he=o.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
`,N=o.article`
  padding: 12px 0;
  border-top: 1px solid #e9ebed;

  &:first-of-type {
    border-top: 0;
  }
`,P=o.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
  color: #646864;
  font-size: 11px;
  line-height: 16px;
`,F=o.p`
  margin: 6px 0 0;
  color: #2f3130;
  font-size: 13px;
  line-height: 18px;
  white-space: pre-wrap;
`;function I(e){if(!e||e===document.body)return`body`;if(e.id)return`#${CSS.escape(e.id)}`;let t=e.getAttribute(`aria-label`);if(t)return`${e.tagName.toLowerCase()}[aria-label="${CSS.escape(t)}"]`;let n=[],r=e;for(;r&&r!==document.body&&n.length<5;){let e=r.tagName.toLowerCase(),t=[...r.parentElement.children].filter(e=>e.tagName===r.tagName);n.unshift(`${e}:nth-of-type(${t.indexOf(r)+1})`),r=r.parentElement}return n.join(` > `)}function L(){try{return JSON.parse(localStorage.getItem(x)||`[]`)}catch{return[]}}function ge(e,t){let[n,r]=(0,u.useState)([]),[i,a]=(0,u.useState)(null),[o,s]=(0,u.useState)(``),c=(0,u.useCallback)(async()=>{if(e){r(L().filter(e=>e.route_key===t.routeKey&&e.state_key===t.stateKey));return}},[t.routeKey,t.stateKey,e]);return(0,u.useEffect)(()=>{c()},[e,c]),{comments:n,create:async e=>{{let t=[...L(),{...e,id:crypto.randomUUID(),created_at:new Date().toISOString(),user_id:`local`}];localStorage.setItem(x,JSON.stringify(t)),await c();return}await g({action:`create`,comment:{...e,page_url:window.location.href}}),await c()},update:async(e,t)=>{{let n=L().map(n=>n.id===e.id?{...n,body:t,updated_at:new Date().toISOString()}:n);localStorage.setItem(x,JSON.stringify(n)),await c();return}await g({action:`update`,id:e.id,body:t}),await c()},remove:async e=>{localStorage.setItem(x,JSON.stringify(L().filter(t=>t.id!==e.id))),await c()},user:i,error:o}}function R(){let e=_(window.location.search),[t,n]=(0,u.useState)(!0),[r,i]=(0,u.useState)(ae(window.location.search)),[a,o]=(0,u.useState)(!1),[d,f]=(0,u.useState)(null),[m,h]=(0,u.useState)(()=>localStorage.getItem(S)||``),[g,b]=(0,u.useState)(``),[x,L]=(0,u.useState)(!1),[R,z]=(0,u.useState)(``),[_e,B]=(0,u.useState)(null),[V,H]=(0,u.useState)(``),[,ve]=(0,u.useState)(0),U=(0,u.useMemo)(()=>ee(),[]),W=U.route,[G,ye]=(0,u.useState)(()=>c(W)),K=ne(),{comments:q,create:be,update:xe,remove:Se,user:Ce,error:J}=ge(e,K);if((0,u.useEffect)(()=>{let e=()=>ye(c(W));return window.addEventListener(`prototype:screen`,e),window.addEventListener(`popstate`,e),()=>{window.removeEventListener(`prototype:screen`,e),window.removeEventListener(`popstate`,e)}},[W]),(0,u.useEffect)(()=>{if(!e)return;let t=()=>ve(e=>e+1);return window.addEventListener(`resize`,t),window.addEventListener(`scroll`,t,!0),()=>{window.removeEventListener(`resize`,t),window.removeEventListener(`scroll`,t,!0)}},[e]),(0,u.useEffect)(()=>{if(!e||!r)return;let t=e=>{if(e.target.closest(`[data-prototype-tools]`))return;e.preventDefault(),e.stopPropagation();let t=e.target,n=t.getBoundingClientRect();f({x:Math.min(e.clientX+12,window.innerWidth-336),y:Math.min(e.clientY+12,window.innerHeight-250),target_selector:I(t),target_text:String(t.innerText||t.getAttribute(`aria-label`)||``).trim().slice(0,160),anchor_x:n.width?(e.clientX-n.left)/n.width:.5,anchor_y:n.height?(e.clientY-n.top)/n.height:.5,viewport_x:e.clientX/window.innerWidth,viewport_y:e.clientY/window.innerHeight})};return document.addEventListener(`click`,t,!0),()=>document.removeEventListener(`click`,t,!0)},[r,e]),!e)return null;let Y=(e,t=null)=>{window.location.assign(te(e,t,{basePath:U.basePath,prototype:!0,comments:r}))},X=W.states?.findIndex(e=>e.id===G?.id)??-1,Z=X>0?W.states[X-1]:null,Q=X>=0&&X<(W.states?.length||0)-1?W.states[X+1]:null,$=async e=>{let t=new URL(window.location.href);e?t.searchParams.set(`prototype`,`1`):(t.searchParams.delete(`prototype`),t.searchParams.delete(`comments`)),await navigator.clipboard.writeText(t.href),z(e?`Review link copied`:`Clean link copied`),window.setTimeout(()=>z(``),1800)};return(0,ie.createPortal)((0,y.jsxs)(re,{children:[(0,y.jsx)(se,{}),(0,y.jsx)(de,{$on:r}),(0,y.jsxs)(`div`,{"data-prototype-tools":!0,children:[q.map((e,t)=>{let n=oe(e,{querySelector:e=>document.querySelector(e),viewportWidth:window.innerWidth,viewportHeight:window.innerHeight});return(0,y.jsx)(fe,{$x:n.x,$y:n.y,onClick:()=>o(!0),"aria-label":`Open comment ${t+1}`,children:t+1},e.id)}),d?(0,y.jsxs)(pe,{$x:d.x,$y:d.y,onSubmit:async e=>{if(e.preventDefault(),!(!m.trim()||!g.trim()||!d)){L(!0);try{localStorage.setItem(S,m.trim()),await be({route_key:K.routeKey,state_key:K.stateKey,author_name:m.trim(),body:g.trim(),...d}),b(``),f(null),o(!0)}catch(e){z(e.message||`Comment could not be saved.`)}finally{L(!1)}}},children:[(0,y.jsx)(C,{children:`Add comment`}),(0,y.jsx)(me,{value:m,onChange:e=>h(e.target.value),placeholder:`Your name`,"aria-label":`Your name`,autoFocus:!m}),(0,y.jsx)(A,{value:g,onChange:e=>b(e.target.value),placeholder:`Write a comment`,"aria-label":`Comment`,autoFocus:!!m}),(0,y.jsxs)(j,{children:[(0,y.jsx)(s,{size:`small`,isBasic:!0,onClick:()=>f(null),type:`button`,children:`Cancel`}),(0,y.jsx)(s,{type:`submit`,size:`small`,isPrimary:!0,disabled:x||!m.trim()||!g.trim(),children:`Add comment`})]})]}):null,a?(0,y.jsxs)(M,{"aria-label":`Prototype comments`,children:[(0,y.jsxs)(he,{children:[(0,y.jsxs)(`div`,{children:[(0,y.jsx)(C,{children:`Comments`}),(0,y.jsxs)(k,{children:[W.label,G?` · ${G.label}`:``]})]}),(0,y.jsx)(w,{onClick:()=>o(!1),"aria-label":`Hide comments`,children:`×`})]}),(0,y.jsx)(k,{$error:!0,children:`Shared storage isn't configured. Comments on this device are saved locally.`}),J?(0,y.jsx)(k,{$error:!0,children:J}):null,q.length?null:(0,y.jsx)(k,{children:`No comments on this screen.`}),q.map((e,t)=>(0,y.jsxs)(N,{children:[(0,y.jsxs)(P,{children:[(0,y.jsxs)(`span`,{children:[t+1,`. `,e.author_name]}),(0,y.jsx)(`time`,{children:new Date(e.created_at).toLocaleString()})]}),e.target_text?(0,y.jsx)(k,{children:e.target_text}):null,_e===e.id?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(A,{value:V,onChange:e=>H(e.target.value),"aria-label":`Edit comment`}),(0,y.jsxs)(j,{children:[(0,y.jsx)(s,{size:`small`,isBasic:!0,onClick:()=>B(null),children:`Cancel`}),(0,y.jsx)(s,{size:`small`,isPrimary:!0,onClick:async()=>{try{await xe(e,V.trim()),B(null)}catch(e){z(e.message||`Comment could not be saved.`)}},disabled:!V.trim(),children:`Save comment`})]})]}):(0,y.jsx)(F,{children:e.body}),v(e,Ce?.id,p)?(0,y.jsxs)(D,{children:[(0,y.jsx)(s,{size:`small`,isLink:!0,onClick:()=>{B(e.id),H(e.body)},children:`Edit`}),(0,y.jsx)(s,{size:`small`,isLink:!0,onClick:()=>Se(e).catch(e=>z(e.message||`Comment could not be deleted.`)),children:`Delete`})]}):null]},e.id))]}):null,(0,y.jsxs)(ce,{$open:t,"aria-label":`Prototype controls`,children:[(0,y.jsxs)(le,{children:[t?(0,y.jsx)(C,{children:`Prototype controls`}):null,(0,y.jsx)(w,{type:`button`,$active:t,onClick:()=>n(e=>!e),"aria-expanded":t,"aria-label":t?`Collapse prototype controls`:`Expand prototype controls`,children:t?`−`:`P`})]}),t?(0,y.jsxs)(ue,{children:[(0,y.jsxs)(T,{children:[`Version`,(0,y.jsx)(E,{value:W.id,onChange:e=>Y(l.find(t=>t.id===e.target.value)),children:l.map(e=>(0,y.jsx)(`option`,{value:e.id,children:e.label},e.id))})]}),W.states?.length?(0,y.jsxs)(T,{children:[`Screen`,(0,y.jsx)(E,{value:G?.id,onChange:e=>Y(W,W.states.find(t=>t.id===e.target.value)),children:W.states.map(e=>(0,y.jsx)(`option`,{value:e.id,children:e.label},e.id))})]}):null,(0,y.jsxs)(D,{children:[(0,y.jsx)(O,{disabled:!Z,onClick:()=>Y(W,Z),children:`Back`}),(0,y.jsx)(O,{onClick:()=>window.location.reload(),children:`Replay`}),(0,y.jsx)(O,{disabled:!Q,onClick:()=>Y(W,Q),children:`Next`})]}),(0,y.jsxs)(D,{children:[(0,y.jsx)(O,{$active:r,onClick:()=>i(e=>!e),children:r?`Stop commenting`:`Add comment`}),(0,y.jsxs)(O,{onClick:()=>o(e=>!e),children:[`Comments (`,q.length,`)`]})]}),(0,y.jsxs)(D,{children:[(0,y.jsx)(O,{onClick:()=>$(!1),children:`Copy clean link`}),(0,y.jsx)(O,{$primary:!0,onClick:()=>$(!0),children:`Copy review link`})]}),R?(0,y.jsx)(k,{children:R}):null]}):null]})]})]}),document.body)}function z(){return typeof window>`u`?null:(0,y.jsx)(R,{})}export{z as PrototypeTools,z as default};