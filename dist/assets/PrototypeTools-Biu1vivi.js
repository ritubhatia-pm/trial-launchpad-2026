import{a as e,c as t,d as n,f as r,g as i,h as a,i as o,l as s,m as c,n as l,o as u,p as d,r as f,s as p,t as m,u as h}from"./aiSummitLabs-BmUVWQAn.js";var ee=[`small`,`medium`,`large`],g=i(a()),_=(0,g.createContext)(void 0),v=()=>(0,g.useContext)(_),y=({isRotated:e,...t})=>g.createElement(p,Object.assign({$position:`start`,$isRotated:e},t));y.displayName=`Button.StartIcon`;var b=y,x=({isRotated:e,...t})=>g.createElement(p,Object.assign({$position:`end`,$isRotated:e},t));x.displayName=`Button.EndIcon`;var S=x,C=i(h()),w=(0,g.forwardRef)(({focusInset:e,isBasic:t,isDanger:n,isLink:r,isNeutral:i,isPill:a,isPrimary:o,isStretched:s,size:c=`medium`,...l},d)=>{let f=v();return g.createElement(u,Object.assign({},l,{$focusInset:e||f,$isBasic:t,$isDanger:n,$isLink:r,$isNeutral:i,$isPill:a,$isPrimary:o,$isStretched:s,$isUnderlined:r,$size:c,ref:d}))});w.displayName=`Button`,w.propTypes={focusInset:C.default.bool,isBasic:C.default.bool,isDanger:C.default.bool,isLink:C.default.bool,isNeutral:C.default.bool,isPill:C.default.bool,isPrimary:C.default.bool,isStretched:C.default.bool,size:C.default.oneOf(ee)};var T=w;T.EndIcon=S,T.StartIcon=b;var te=i(c(),1),E=`https://script.google.com/macros/s/AKfycbyNNMaQDZsSarR3hf_uB0m5pOAlvBI9zQEJ1feDd_Y99cTlUhk7eAvjgJCWlnmFYVE-gg/exec`,D=`trial-launchpad-reviewer-id`,O=!!E;function k(){let e=localStorage.getItem(D);return e||(e=crypto.randomUUID(),localStorage.setItem(D,e)),e}async function A(e){if(!e.ok)throw Error(`Comments could not be reached.`);let t=await e.json();if(t.ok===!1)throw Error(t.error||`Comments could not be saved.`);return t}async function j({routeKey:e,stateKey:t}){let n=new URL(E);return n.searchParams.set(`route_key`,e),n.searchParams.set(`state_key`,t),n.searchParams.set(`user_id`,k()),(await A(await fetch(n))).comments||[]}async function M(e){return A(await fetch(E,{method:`POST`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify({...e,user_id:k()})}))}function N(e=``){return new URLSearchParams(e).get(`prototype`)===`1`}function ne(e=``){return N(e)&&new URLSearchParams(e).get(`comments`)===`1`}function re(e,t,n=!0){return n?!!(t&&e.user_id===t):e.user_id===`local`}function ie(e,t={}){let{querySelector:n=()=>null,viewportWidth:r=0,viewportHeight:i=0}=t;if(e.target_selector)try{let t=n(e.target_selector);if(t){let n=t.getBoundingClientRect();return{x:n.left+n.width*e.anchor_x,y:n.top+n.height*e.anchor_y}}}catch{}return{x:r*e.viewport_x,y:i*e.viewport_y}}var P=t(),F=2147483e3,I=`trial-launchpad-prototype-comments`,L=`trial-launchpad-reviewer-name`,R=15e3,ae=n`
  [data-prototype-tools] {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
`,oe=d.aside`
  position: fixed;
  z-index: ${F};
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
`,se=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`,z=d.strong`
  font-size: 13px;
  line-height: 20px;
`,B=d.button`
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
`,ce=d.div`
  display: grid;
  gap: 10px;
  margin-top: 10px;
`,V=d.label`
  display: grid;
  gap: 4px;
  font-size: 11px;
  line-height: 16px;
  font-weight: 600;
  color: #646864;
`,H=d.select`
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
`,U=d.div`
  display: flex;
  align-items: center;
  gap: 6px;

  > * {
    flex: 1;
  }
`,W=d.button`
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
`,G=d.p`
  margin: 0;
  font-size: 11px;
  line-height: 16px;
  color: ${({$error:e})=>e?`#b01600`:`#646864`};
`,le=n`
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
`,ue=d.button`
  position: fixed;
  z-index: ${F-2};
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
`,de=d.form`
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
`,fe=d.input`
  width: 100%;
  height: 36px;
  box-sizing: border-box;
  margin-top: 4px;
  padding: 8px 10px;
  border: 1px solid #c2c8cc;
  border-radius: 8px;
  font: inherit;
  font-size: 13px;
`,K=d.textarea`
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
`,q=d.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 10px;
`,pe=d.aside`
  position: fixed;
  z-index: ${F};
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
`,me=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
`,he=d.article`
  padding: 12px 0;
  border-top: 1px solid #e9ebed;

  &:first-of-type {
    border-top: 0;
  }
`,ge=d.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
  color: #646864;
  font-size: 11px;
  line-height: 16px;
`,_e=d.p`
  margin: 6px 0 0;
  color: #2f3130;
  font-size: 13px;
  line-height: 18px;
  white-space: pre-wrap;
`;function ve(e){if(!e||e===document.body)return`body`;if(e.id)return`#${CSS.escape(e.id)}`;let t=e.getAttribute(`aria-label`);if(t)return`${e.tagName.toLowerCase()}[aria-label="${CSS.escape(t)}"]`;let n=[],r=e;for(;r&&r!==document.body&&n.length<5;){let e=r.tagName.toLowerCase(),t=[...r.parentElement.children].filter(e=>e.tagName===r.tagName);n.unshift(`${e}:nth-of-type(${t.indexOf(r)+1})`),r=r.parentElement}return n.join(` > `)}function J(){try{return JSON.parse(localStorage.getItem(I)||`[]`)}catch{return[]}}function ye(e,t){let[n,r]=(0,g.useState)([]),[i,a]=(0,g.useState)(null),[o,s]=(0,g.useState)(``),c=(0,g.useCallback)(async()=>{if(e){if(!O){r(J().filter(e=>e.route_key===t.routeKey&&e.state_key===t.stateKey));return}try{let e=k();a({id:e});let n=await j({routeKey:t.routeKey,stateKey:t.stateKey});r(n.map(t=>({...t,user_id:t.owned?e:null}))),s(``)}catch(e){s(e.message||`Comments could not load.`)}}},[t.routeKey,t.stateKey,e]);return(0,g.useEffect)(()=>{if(c(),!e||!O)return;let t=window.setInterval(c,R);return()=>window.clearInterval(t)},[e,c]),{comments:n,create:async e=>{if(!O){let t=[...J(),{...e,id:crypto.randomUUID(),created_at:new Date().toISOString(),user_id:`local`}];localStorage.setItem(I,JSON.stringify(t)),await c();return}await M({action:`create`,comment:{...e,page_url:window.location.href}}),await c()},update:async(e,t)=>{if(!O){let n=J().map(n=>n.id===e.id?{...n,body:t,updated_at:new Date().toISOString()}:n);localStorage.setItem(I,JSON.stringify(n)),await c();return}await M({action:`update`,id:e.id,body:t}),await c()},remove:async e=>{if(!O){localStorage.setItem(I,JSON.stringify(J().filter(t=>t.id!==e.id))),await c();return}await M({action:`delete`,id:e.id}),await c()},user:i,error:o}}function Y(){let t=N(window.location.search),[n,r]=(0,g.useState)(!0),[i,a]=(0,g.useState)(ne(window.location.search)),[c,u]=(0,g.useState)(!1),[d,p]=(0,g.useState)(null),[h,ee]=(0,g.useState)(()=>localStorage.getItem(L)||``),[_,v]=(0,g.useState)(``),[y,b]=(0,g.useState)(!1),[x,S]=(0,g.useState)(``),[C,w]=(0,g.useState)(null),[E,D]=(0,g.useState)(``),[,k]=(0,g.useState)(0),A=(0,g.useMemo)(()=>o(),[]),j=A.route,[M,F]=(0,g.useState)(()=>e(j)),I=f(),{comments:R,create:J,update:Y,remove:X,user:be,error:xe}=ye(t,I);if((0,g.useEffect)(()=>{let t=()=>F(e(j));return window.addEventListener(`prototype:screen`,t),window.addEventListener(`popstate`,t),()=>{window.removeEventListener(`prototype:screen`,t),window.removeEventListener(`popstate`,t)}},[j]),(0,g.useEffect)(()=>{if(!t)return;let e=()=>k(e=>e+1);return window.addEventListener(`resize`,e),window.addEventListener(`scroll`,e,!0),()=>{window.removeEventListener(`resize`,e),window.removeEventListener(`scroll`,e,!0)}},[t]),(0,g.useEffect)(()=>{if(!t||!i)return;let e=e=>{if(e.target.closest(`[data-prototype-tools]`))return;e.preventDefault(),e.stopPropagation();let t=e.target,n=t.getBoundingClientRect();p({x:Math.min(e.clientX+12,window.innerWidth-336),y:Math.min(e.clientY+12,window.innerHeight-250),target_selector:ve(t),target_text:String(t.innerText||t.getAttribute(`aria-label`)||``).trim().slice(0,160),anchor_x:n.width?(e.clientX-n.left)/n.width:.5,anchor_y:n.height?(e.clientY-n.top)/n.height:.5,viewport_x:e.clientX/window.innerWidth,viewport_y:e.clientY/window.innerHeight})};return document.addEventListener(`click`,e,!0),()=>document.removeEventListener(`click`,e,!0)},[i,t]),!t)return null;let Z=(e,t=null)=>{window.location.assign(l(e,t,{basePath:A.basePath,prototype:!0,comments:i}))},Q=j.states?.findIndex(e=>e.id===M?.id)??-1,Se=Q>0?j.states[Q-1]:null,Ce=Q>=0&&Q<(j.states?.length||0)-1?j.states[Q+1]:null,$=async e=>{let t=new URL(window.location.href);e?t.searchParams.set(`prototype`,`1`):(t.searchParams.delete(`prototype`),t.searchParams.delete(`comments`)),await navigator.clipboard.writeText(t.href),S(e?`Review link copied`:`Clean link copied`),window.setTimeout(()=>S(``),1800)};return(0,te.createPortal)((0,P.jsxs)(s,{children:[(0,P.jsx)(ae,{}),(0,P.jsx)(le,{$on:i}),(0,P.jsxs)(`div`,{"data-prototype-tools":!0,children:[(i||c?R:[]).map((e,t)=>{let n=ie(e,{querySelector:e=>document.querySelector(e),viewportWidth:window.innerWidth,viewportHeight:window.innerHeight});return(0,P.jsx)(ue,{$x:n.x,$y:n.y,onClick:()=>u(!0),"aria-label":`Open comment ${t+1}`,children:t+1},e.id)}),d?(0,P.jsxs)(de,{$x:d.x,$y:d.y,onSubmit:async e=>{if(e.preventDefault(),!(!h.trim()||!_.trim()||!d)){b(!0);try{localStorage.setItem(L,h.trim()),await J({route_key:I.routeKey,state_key:I.stateKey,author_name:h.trim(),body:_.trim(),...d}),v(``),p(null),u(!0)}catch(e){S(e.message||`Comment could not be saved.`)}finally{b(!1)}}},children:[(0,P.jsx)(z,{children:`Add comment`}),(0,P.jsx)(fe,{value:h,onChange:e=>ee(e.target.value),placeholder:`Your name`,"aria-label":`Your name`,autoFocus:!h}),(0,P.jsx)(K,{value:_,onChange:e=>v(e.target.value),placeholder:`Write a comment`,"aria-label":`Comment`,autoFocus:!!h}),(0,P.jsxs)(q,{children:[(0,P.jsx)(T,{size:`small`,isBasic:!0,onClick:()=>p(null),type:`button`,children:`Cancel`}),(0,P.jsx)(T,{type:`submit`,size:`small`,isPrimary:!0,disabled:y||!h.trim()||!_.trim(),children:`Add comment`})]})]}):null,c?(0,P.jsxs)(pe,{"aria-label":`Prototype comments`,children:[(0,P.jsxs)(me,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(z,{children:`Comments`}),(0,P.jsxs)(G,{children:[j.label,M?` · ${M.label}`:``]})]}),(0,P.jsx)(B,{onClick:()=>u(!1),"aria-label":`Hide comments`,children:`×`})]}),O?null:(0,P.jsx)(G,{$error:!0,children:`Shared storage isn't configured. Comments on this device are saved locally.`}),xe?(0,P.jsx)(G,{$error:!0,children:xe}):null,R.length?null:(0,P.jsx)(G,{children:`No comments on this screen.`}),R.map((e,t)=>(0,P.jsxs)(he,{children:[(0,P.jsxs)(ge,{children:[(0,P.jsxs)(`span`,{children:[t+1,`. `,e.author_name]}),(0,P.jsx)(`time`,{children:new Date(e.created_at).toLocaleString()})]}),e.target_text?(0,P.jsx)(G,{children:e.target_text}):null,C===e.id?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(K,{value:E,onChange:e=>D(e.target.value),"aria-label":`Edit comment`}),(0,P.jsxs)(q,{children:[(0,P.jsx)(T,{size:`small`,isBasic:!0,onClick:()=>w(null),children:`Cancel`}),(0,P.jsx)(T,{size:`small`,isPrimary:!0,onClick:async()=>{try{await Y(e,E.trim()),w(null)}catch(e){S(e.message||`Comment could not be saved.`)}},disabled:!E.trim(),children:`Save comment`})]})]}):(0,P.jsx)(_e,{children:e.body}),re(e,be?.id,O)?(0,P.jsxs)(U,{children:[(0,P.jsx)(T,{size:`small`,isLink:!0,onClick:()=>{w(e.id),D(e.body)},children:`Edit`}),(0,P.jsx)(T,{size:`small`,isLink:!0,onClick:()=>X(e).catch(e=>S(e.message||`Comment could not be deleted.`)),children:`Delete`})]}):null]},e.id))]}):null,(0,P.jsxs)(oe,{$open:n,"aria-label":`Prototype controls`,children:[(0,P.jsxs)(se,{children:[n?(0,P.jsx)(z,{children:`Prototype controls`}):null,(0,P.jsx)(B,{type:`button`,$active:n,onClick:()=>r(e=>!e),"aria-expanded":n,"aria-label":n?`Collapse prototype controls`:`Expand prototype controls`,children:n?`−`:`P`})]}),n?(0,P.jsxs)(ce,{children:[(0,P.jsxs)(V,{children:[`Version`,(0,P.jsx)(H,{value:j.id,onChange:e=>Z(m.find(t=>t.id===e.target.value)),children:m.map(e=>(0,P.jsx)(`option`,{value:e.id,children:e.label},e.id))})]}),j.states?.length?(0,P.jsxs)(V,{children:[`Screen`,(0,P.jsx)(H,{value:M?.id,onChange:e=>Z(j,j.states.find(t=>t.id===e.target.value)),children:j.states.map(e=>(0,P.jsx)(`option`,{value:e.id,children:e.label},e.id))})]}):null,(0,P.jsxs)(U,{children:[(0,P.jsx)(W,{disabled:!Se,onClick:()=>Z(j,Se),children:`Back`}),(0,P.jsx)(W,{onClick:()=>window.location.reload(),children:`Replay`}),(0,P.jsx)(W,{disabled:!Ce,onClick:()=>Z(j,Ce),children:`Next`})]}),(0,P.jsxs)(U,{children:[(0,P.jsx)(W,{$active:i,onClick:()=>{i&&p(null),a(e=>!e)},children:i?`Stop commenting`:`Add comment`}),(0,P.jsxs)(W,{onClick:()=>u(e=>!e),children:[`Comments (`,R.length,`)`]})]}),(0,P.jsxs)(U,{children:[(0,P.jsx)(W,{onClick:()=>$(!1),children:`Copy clean link`}),(0,P.jsx)(W,{$primary:!0,onClick:()=>$(!0),children:`Copy review link`})]}),x?(0,P.jsx)(G,{children:x}):null]}):null]})]})]}),document.body)}function X(){return typeof window>`u`?null:(0,P.jsx)(Y,{})}export{X as PrototypeTools,X as default};