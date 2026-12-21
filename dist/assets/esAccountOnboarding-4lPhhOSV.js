import{a as e,c as t,d as n,i as r,l as i,n as a,r as o,t as s}from"./jsx-runtime-DnFORT_7.js";import{t as c}from"./src-CNyK9DRa.js";import{g as l}from"./StyledBaseIcon-TKaZF6oK.js";import{t as u}from"./ThemeProvider-CtO4wVjW.js";import{a as d,c as f,i as p,n as m,o as h,r as g,s as _,t as v}from"./check-circle-fill-CsjAEf_8.js";import{t as y}from"./PrototypeToolsGate-NmcJrFyJ.js";import{i as b,n as x,r as S,t as C}from"./user-group-fill-627M-87q.js";import{t as ee}from"./grid-2x2-fill-Cp0Yqh-P.js";var w=n(i(),1),te=c(),T={TEAM:`team-management`,CHANNELS:`employee-channels`,ASSETS:`assets-applications`,CATALOG:`request-catalog`,WORKFLOWS:`workflows-fulfillment`,AI:`ai-agents`,INVITE:`invite-employees`},E={NOT_STARTED:`not_started`,IN_PROGRESS:`in_progress`,COMPLETE:`complete`,OPTIONAL:`optional`,SKIPPED:`skipped`},ne=[{id:T.TEAM,order:1,title:`Team management`,outcome:`Your service team can sign in.`,effort:`20–30 min`,nextAction:`Choose how to provision agents and admins`,helper:`Set up the people who operate Zendesk — agents, admins, and service teams. This path is separate from inviting employee requesters.`,tasks:[{id:`team-choose-method`,title:`Choose SCIM or manual setup`,helper:`Pick how agents and admins will be provisioned.`,required:!0,flow:`team-method`},{id:`team-scim-connect`,title:`Connect SCIM for agents and admins`,helper:`Link your IdP and configure the staff SCIM app.`,required:!0,flow:`team-scim`,when:e=>e.staffMethod===`scim`},{id:`team-manual-invite`,title:`Invite agents and admins manually`,helper:`Add staff by email and assign starter roles.`,required:!0,flow:`team-manual`,when:e=>e.staffMethod===`manual`},{id:`team-map-attributes`,title:`Map staff attributes and groups`,helper:`Map roles, team membership, and routing attributes.`,required:!0,flow:`team-map`},{id:`team-sso`,title:`Configure staff SSO and test sign-in`,helper:`Confirm agents can authenticate with your IdP.`,required:!0,flow:`team-sso`},{id:`team-create-teams`,title:`Create or sync service teams`,helper:`Define IT, HR, Facilities, or other fulfillment teams.`,required:!0,flow:`team-create`},{id:`team-roles`,title:`Assign roles and permissions`,helper:`Set admin, agent, and light-agent access.`,required:!0,flow:`team-roles`},{id:`team-pilot`,title:`Test with a small staff group`,helper:`Validate sign-in and permissions with a pilot cohort.`,required:!0,flow:`team-pilot`}]},{id:T.CHANNELS,order:2,title:`Employee channels`,outcome:`Employees can get help where they work.`,effort:`15–25 min`,nextAction:`Configure Help Center and messaging channels`,helper:`Choose where employees submit requests. Skip any channel that is not applicable.`,tasks:[{id:`channel-help-center`,title:`Configure Help Center`,helper:`Brand and publish the employee self-service portal.`,required:!0,flow:`channel-help-center`},{id:`channel-email`,title:`Connect employee support email`,helper:`Route inbound employee email into Employee Service.`,required:!1,optional:!0,flow:`channel-email`},{id:`channel-slack`,title:`Connect Slack`,helper:`Let employees request help from Slack.`,required:!1,optional:!0,flow:`channel-slack`},{id:`channel-teams`,title:`Connect Microsoft Teams`,helper:`Let employees request help from Teams.`,required:!1,optional:!0,flow:`channel-teams`},{id:`channel-preview`,title:`Preview the employee experience`,helper:`See how requests appear across configured channels.`,required:!0,flow:`channel-preview`}]},{id:T.ASSETS,order:3,title:`Assets and applications`,outcome:`Inventory is ready for request forms.`,effort:`15–20 min`,nextAction:`Connect an asset or SaaS source`,helper:`Import devices and SaaS apps so request forms can reference assigned inventory.`,tasks:[{id:`assets-connect`,title:`Connect asset and SaaS sources`,helper:`Link MDM, CMDB, or SaaS management tools.`,required:!0,flow:`assets-connect`},{id:`assets-sync`,title:`Import or sync inventory`,helper:`Pull devices, ownership, and application assignments.`,required:!0,flow:`assets-sync`},{id:`assets-validate`,title:`Review ownership and fields`,helper:`Validate mapped fields before forms depend on them.`,required:!0,flow:`assets-validate`}]},{id:T.CATALOG,order:4,title:`Request catalog`,outcome:`Employees can submit the right requests.`,effort:`20–30 min`,nextAction:`Create your first request types`,helper:`Build request types and forms. Asset-dependent forms show a soft prerequisite — non-asset types stay unblocked.`,tasks:[{id:`catalog-create-types`,title:`Create request types and services`,helper:`Start with IT support, access, and equipment requests.`,required:!0,flow:`catalog-create`},{id:`catalog-forms`,title:`Configure forms and required fields`,helper:`Add instructions, visibility, and ownership.`,required:!0,flow:`catalog-forms`},{id:`catalog-asset-form`,title:`Configure an asset-related form`,helper:`Example: laptop replacement using assigned devices.`,required:!1,optional:!0,flow:`catalog-asset-form`,softBlock:`assets`}]},{id:T.WORKFLOWS,order:5,title:`Workflows and fulfillment`,outcome:`Requests route to the right owners.`,effort:`15–25 min`,nextAction:`Choose a workflow template`,helper:`Set routing, approvals, and escalations. Template clicks open the advanced action flow creator with a preloaded prompt.`,tasks:[{id:`workflow-templates`,title:`Start from a workflow template`,helper:`Use Troubleshoot an IT issue or Request a laptop replacement.`,required:!0,flow:`workflow-templates`},{id:`workflow-routing`,title:`Configure routing and approvals`,helper:`Set priorities, escalations, and handoffs.`,required:!0,flow:`workflow-routing`},{id:`workflow-test`,title:`Test a fulfillment path`,helper:`Run a sample request end to end.`,required:!0,flow:`workflow-test`}]},{id:T.AI,order:6,title:`AI agents`,outcome:`AI can resolve common employee requests.`,effort:`15–20 min`,nextAction:`Connect knowledge and configure your AI agent`,helper:`If Slack or Teams is already connected, deployment skips channel setup.`,tasks:[{id:`ai-knowledge`,title:`Connect approved knowledge`,helper:`Link Help Center articles and approved sources.`,required:!0,flow:`ai-knowledge`},{id:`ai-configure`,title:`Configure your AI agent`,helper:`Set tone, topics, and escalation rules.`,required:!0,flow:`ai-configure`},{id:`ai-test`,title:`Test common and edge-case requests`,helper:`Validate answers before going live.`,required:!0,flow:`ai-test`},{id:`ai-deploy`,title:`Deploy to employee channels`,helper:`Publish to Slack, Teams, and email.`,required:!0,flow:`ai-deploy`}]},{id:T.INVITE,order:7,title:`Invite employees and launch`,outcome:`Employees can submit requests.`,effort:`15–25 min`,nextAction:`Choose how to provision employee requesters`,helper:`Provision end users who submit requests. This is a separate SCIM path from Team management, even if you reuse the same IdP.`,tasks:[{id:`invite-method`,title:`Choose SCIM or another method for employees`,helper:`Keep employee requester provisioning separate from staff.`,required:!0,flow:`invite-method`},{id:`invite-scim`,title:`Configure employee SCIM`,helper:`May share the IdP connection, but uses a distinct app/path.`,required:!0,flow:`invite-scim`,when:e=>e.employeeMethod===`scim`},{id:`invite-other`,title:`Import or invite employee requesters`,helper:`CSV import, directory sync, or email invites.`,required:!0,flow:`invite-other`,when:e=>e.employeeMethod===`other`},{id:`invite-map`,title:`Map employee attributes`,helper:`Identity, visibility, department, and routing fields.`,required:!0,flow:`invite-map`},{id:`invite-signin`,title:`Configure employee sign-in`,helper:`SSO or Help Center authentication for requesters.`,required:!1,optional:!0,flow:`invite-signin`},{id:`invite-pilot`,title:`Pilot with a small employee group`,helper:`Confirm channels and request options before broad rollout.`,required:!0,flow:`invite-pilot`},{id:`invite-launch`,title:`Expand rollout and communicate launch`,helper:`Share how employees get help and what is available.`,required:!0,flow:`invite-launch`}]}];function D(e,t){return e.tasks.filter(e=>!e.when||e.when(t))}function re(e,t,n,r){let i=D(e,r);if(!i.length)return E.NOT_STARTED;let a=i.filter(e=>t.has(e.id)||n.has(e.id)).length,o=i.filter(e=>e.required!==!1&&!e.optional).every(e=>t.has(e.id)||n.has(e.id));return o&&a===i.length||o?E.COMPLETE:a>0?E.IN_PROGRESS:i.every(e=>e.optional)?E.OPTIONAL:E.NOT_STARTED}function ie(e,t,n,r){return D(e,r).find(e=>!t.has(e.id)&&!n.has(e.id))||null}function ae(e,t,n){let r=ne.flatMap(e=>D(e,n)).filter(e=>e.required!==!1&&!e.optional);return{done:r.filter(n=>e.has(n.id)||t.has(n.id)).length,total:r.length}}var O={defaultFg:`#2f3941`,descFg:`#68737d`,eyebrowFg:`#646864`,cardBorder:`#dcdcda`,cardBorderSubtle:`#eae9e8`,visualBorder:`#d8dcde`,inputBorder:`#b7b7b3`,blue100:`#f3f6fb`,blue200:`#e4eaf6`,green100:`#f0f3e3`,linkFg:`#406cc4`,blue600:`#698cd3`,emphasis:`#2f3130`,successFg:`#4b7d04`,kaleBg:`#ecf9f9`,accent:`#8d59b1`,subtleBg:`#f8f9f9`,canvas:`#f8f9f9`,white:`#ffffff`,warningBg:`#fff7ed`,warningBorder:`#f5c99a`,warningFg:`#8a5a00`,optionalFg:`#68737d`},k=`cubic-bezier(0.16, 1, 0.3, 1)`,oe=n(t(),1),A=s(),se=a`
  from { opacity: 0; }
  to { opacity: 1; }
`,ce=a`
  from { opacity: 1; }
  to { opacity: 0; }
`,le=a`
  from { opacity: 0; transform: translateY(12px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,ue=a`
  from { opacity: 1; transform: translateY(0) scale(1); }
  to { opacity: 0; transform: translateY(8px) scale(0.98); }
`,de=e.div`
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(15, 20, 25, 0.48);
  backdrop-filter: blur(2px);
  animation: ${({$closing:e})=>e?r`${ce} 0.2s ease both`:r`${se} 0.2s ease both`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    backdrop-filter: none;
  }
`,fe=e.div`
  position: relative;
  width: ${({$width:e})=>e||720}px;
  max-width: calc(100vw - 48px);
  max-height: calc(100vh - 48px);
  display: flex;
  flex-direction: column;
  background: ${O.white};
  border-radius: 16px;
  box-shadow: 0 20px 28px rgba(10, 13, 14, 0.16);
  overflow: hidden;
  animation: ${({$closing:e})=>e?r`${ue} 0.22s ease both`:r`${le} 0.24s ${k} both`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,pe=e.button`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: ${O.descFg};
  cursor: pointer;

  &:hover {
    background: rgba(100, 104, 100, 0.1);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`,me=e.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 28px 48px 0 28px;
`,he=e.p`
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${O.eyebrowFg};
`,ge=e.h2`
  margin: 0;
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: 0.352px;
  color: ${O.defaultFg};
`,_e=e.p`
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: ${O.descFg};
`,ve=e.div`
  display: flex;
  gap: 8px;
  padding: 16px 28px 0;
  flex-wrap: wrap;
`,ye=e.div`
  height: 4px;
  flex: 1 1 32px;
  min-width: 24px;
  max-width: 64px;
  border-radius: 99px;
  background: ${({$active:e,$done:t})=>t||e?O.emphasis:O.cardBorder};
  opacity: ${({$active:e,$done:t})=>t||e?1:.7};
`,be=e.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 20px 28px 8px;
`,xe=e.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 16px 28px 20px;
  border-top: 1px solid ${O.cardBorderSubtle};
  background: ${O.white};
`,Se=e.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Ce=e.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,j=e.button`
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 99px;
  background: transparent;
  color: ${O.emphasis};
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: rgba(47, 49, 48, 0.06);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,we=e.button`
  height: 40px;
  padding: 0 18px;
  border: none;
  border-radius: 99px;
  background: ${O.emphasis};
  color: ${O.white};
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #1f2120;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`,Te=e(j)`
  border: 1px solid ${O.inputBorder};
`,Ee=220;function M({width:e=760,eyebrow:t,title:n,subtitle:r,step:i=0,stepCount:a=1,labelledBy:o=`es-walkthrough-title`,onClose:s,onComplete:c,onBack:l,primaryLabel:u=`Continue`,primaryDisabled:d=!1,onPrimary:f,secondaryLabel:p,onSecondary:h,skipLabel:g,onSkip:_,children:v,hideClose:y=!1}){let[b,x]=(0,w.useState)(!1),S=e=>{x(t=>t||(window.setTimeout(()=>{s?.(),e===`complete`&&c?.()},Ee),!0))};return(0,w.useEffect)(()=>{let e=e=>{e.key===`Escape`&&S()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[]),(0,oe.createPortal)((0,A.jsx)(de,{$closing:b,onMouseDown:()=>S(),children:(0,A.jsxs)(fe,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":o,$width:e,$closing:b,onMouseDown:e=>e.stopPropagation(),children:[!y&&(0,A.jsx)(pe,{type:`button`,"aria-label":`Close`,onClick:()=>S(),children:(0,A.jsx)(m,{})}),(0,A.jsxs)(me,{children:[t&&(0,A.jsx)(he,{children:t}),(0,A.jsx)(ge,{id:o,children:n}),r&&(0,A.jsx)(_e,{children:r})]}),a>1&&(0,A.jsx)(ve,{"aria-hidden":`true`,children:Array.from({length:a}).map((e,t)=>(0,A.jsx)(ye,{$active:t===i,$done:t<i},t))}),(0,A.jsx)(be,{children:v}),(0,A.jsxs)(xe,{children:[(0,A.jsxs)(Se,{children:[l&&(0,A.jsx)(j,{type:`button`,onClick:l,disabled:i===0,children:`Back`}),g&&_&&(0,A.jsx)(j,{type:`button`,onClick:()=>_(()=>S()),children:g})]}),(0,A.jsxs)(Ce,{children:[p&&h&&(0,A.jsx)(Te,{type:`button`,onClick:()=>h(()=>S()),children:p}),(0,A.jsx)(we,{type:`button`,disabled:d,onClick:()=>{f?f(()=>S(`complete`)):S(`complete`)},children:u})]})]})]})}),document.body)}var N=e.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
`,P=e.button`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  text-align: left;
  padding: 16px;
  border: 1.5px solid ${({$selected:e})=>e?O.blue600:O.cardBorder};
  border-radius: 12px;
  background: ${({$selected:e})=>e?O.blue100:O.white};
  box-shadow: ${({$selected:e})=>e?`inset 0 0 0 1px ${O.blue600}`:`none`};
  cursor: pointer;
  color: ${O.defaultFg};
  font: inherit;
  transition: border-color 0.15s ease, background-color 0.15s ease;

  &:hover {
    border-color: ${O.blue600};
  }
`,F=e.span`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
`,I=e.span`
  font-size: 12px;
  line-height: 16px;
  color: ${O.descFg};
`,L=e.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,R=e.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: ${O.defaultFg};
`,z=e.input`
  height: 40px;
  padding: 0 12px;
  border: 1px solid ${O.inputBorder};
  border-radius: 8px;
  font: inherit;
  font-size: 14px;
  color: ${O.defaultFg};
  background: ${O.white};

  &:focus {
    outline: none;
    border-color: ${O.blue600};
    box-shadow: 0 0 0 2px ${O.blue200};
  }
`,B=e.select`
  height: 40px;
  padding: 0 12px;
  border: 1px solid ${O.inputBorder};
  border-radius: 8px;
  font: inherit;
  font-size: 14px;
  color: ${O.defaultFg};
  background: ${O.white};
`,V=e.p`
  margin: 0;
  font-size: 13px;
  line-height: 18px;
  color: ${O.descFg};
`,H=e.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid
    ${({$tone:e})=>e===`warning`?O.warningBorder:e===`success`?`#c5db8d`:O.cardBorder};
  background: ${({$tone:e})=>e===`warning`?O.warningBg:e===`success`?O.green100:O.subtleBg};
  color: ${({$tone:e})=>e===`warning`?O.warningFg:O.defaultFg};
  font-size: 13px;
  line-height: 18px;
`,U=e.div`
  border: 1px solid ${O.cardBorder};
  border-radius: 12px;
  overflow: hidden;
`,W=e.div`
  display: grid;
  grid-template-columns: 1fr 24px 1fr;
  gap: 8px;
  align-items: center;
  padding: 10px 12px;
  border-bottom: 1px solid ${O.cardBorderSubtle};
  font-size: 13px;

  &:last-child {
    border-bottom: none;
  }
`,De=e.span`
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border-radius: 99px;
  background: ${O.subtleBg};
  color: ${O.descFg};
  font-size: 11px;
  font-weight: 600;
`,G=e.div`
  border: 1px solid ${O.visualBorder};
  border-radius: 12px;
  background: ${O.kaleBg};
  padding: 16px;
  min-height: 120px;
`,K=e.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,q=e.li`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  line-height: 20px;
  color: ${O.defaultFg};
`,Oe=e.textarea`
  width: 100%;
  min-height: 110px;
  padding: 12px;
  border: 1px solid ${O.inputBorder};
  border-radius: 10px;
  resize: vertical;
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  color: ${O.defaultFg};
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${O.blue600};
    box-shadow: 0 0 0 2px ${O.blue200};
  }
`,ke=e.div`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 16px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`,Ae=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,je=e.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid ${O.cardBorder};
  background: ${O.white};
`,Me=e.strong`
  font-size: 13px;
  color: ${O.defaultFg};
`,Ne=e.span`
  font-size: 12px;
  color: ${O.descFg};
`,Pe={"it-troubleshoot":{name:`Troubleshoot an IT issue`,prompt:`When an employee reports an IT issue, classify urgency, gather device and recent-change context, route to the right IT queue, and escalate if SLA risk appears.`,nodes:[{title:`Trigger`,meta:`New IT support request`},{title:`Classify`,meta:`Priority from impact + urgency`},{title:`Enrich`,meta:`Pull assigned device + recent tickets`},{title:`Route`,meta:`IT Service Desk · Tier 1`},{title:`Escalate`,meta:`If unresolved after 4 business hours`}]},"laptop-replacement":{name:`Request a laptop replacement`,prompt:`When an employee requests a laptop replacement, confirm their assigned device, collect reason and preferred model options, require manager approval, then hand off to procurement and asset update.`,nodes:[{title:`Trigger`,meta:`Laptop replacement form submitted`},{title:`Asset check`,meta:`Assigned device from inventory`},{title:`Options`,meta:`Replacement product catalog (not inventory)`},{title:`Approval`,meta:`Manager + IT asset owner`},{title:`Fulfill`,meta:`Procurement → ship → update asset record`}]}};function Fe({templateId:e,onClose:t,onComplete:n}){let r=Pe[e]||Pe[`it-troubleshoot`],[i,a]=(0,w.useState)(0),[o,s]=(0,w.useState)(r.prompt),[c,l]=(0,w.useState)(r.name),[u,d]=(0,w.useState)(!1),[f,p]=(0,w.useState)(!1);return(0,A.jsxs)(M,{width:880,eyebrow:`Advanced action flow creator`,title:i===0?`Refine the prompt`:i===1?`Review generated flow`:`Flow ready`,subtitle:i===0?`Template prompt is preloaded. Adjust it before generating the action flow.`:i===1?`Routing, approvals, and handoffs are drafted from your prompt.`:`This fulfillment path is saved to your Employee Service workflows.`,step:i,stepCount:3,onClose:t,onComplete:n,onBack:i>0?()=>a(e=>e-1):void 0,primaryLabel:i===0?`Generate flow`:i===1?u?`Save flow`:`Run test`:`Done`,primaryDisabled:i===0&&!o.trim(),onPrimary:e=>{if(i===0){a(1),d(!1),p(!1);return}if(i===1&&!u){if(!f&&c.toLowerCase().includes(`fail`)){p(!0);return}d(!0),p(!1);return}if(i===1){a(2);return}e()},secondaryLabel:i===1&&f?`Retry test`:void 0,onSecondary:i===1&&f?()=>{p(!1),d(!0)}:void 0,children:[i===0&&(0,A.jsxs)(L,{children:[(0,A.jsxs)(R,{children:[`Flow name`,(0,A.jsx)(z,{value:c,onChange:e=>l(e.target.value)})]}),(0,A.jsxs)(R,{children:[`Prompt`,(0,A.jsx)(Oe,{value:o,onChange:e=>s(e.target.value),"aria-label":`Action flow prompt`})]}),(0,A.jsx)(V,{children:`Tip: mention assigned assets separately from replacement product options when the request involves equipment.`})]}),i===1&&(0,A.jsxs)(ke,{children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(V,{style:{marginBottom:10},children:`Generated actions`}),(0,A.jsx)(Ae,{children:r.nodes.map(e=>(0,A.jsxs)(je,{children:[(0,A.jsx)(Me,{children:e.title}),(0,A.jsx)(Ne,{children:e.meta})]},e.title))}),f&&(0,A.jsx)(H,{$tone:`warning`,style:{marginTop:12},children:`Test did not complete — sample approval timed out. Retry or adjust the escalation step.`}),u&&!f&&(0,A.jsx)(H,{$tone:`success`,style:{marginTop:12},children:`Test succeeded — sample request routed and approval recorded.`})]}),(0,A.jsxs)(G,{children:[(0,A.jsx)(V,{style:{marginBottom:8,color:O.defaultFg},children:(0,A.jsx)(`strong`,{children:c})}),(0,A.jsx)(V,{children:o})]})]}),i===2&&(0,A.jsxs)(H,{$tone:`success`,children:[(0,A.jsx)(`strong`,{children:c}),` is available for request types in your catalog. You can refine conditions later in Admin Center → Workflows.`]})]})}var Ie=[{id:`okta`,title:`Okta`,desc:`SCIM 2.0 + SAML / OIDC for staff or employees`},{id:`entra`,title:`Microsoft Entra ID`,desc:`Enterprise apps, SCIM provisioning, SSO`},{id:`google`,title:`Google Workspace`,desc:`Directory sync and SSO for Google orgs`},{id:`onelogin`,title:`OneLogin`,desc:`SCIM app and SAML SSO`},{id:`other`,title:`Other IdP`,desc:`Generic SCIM endpoint and metadata upload`}],Le=[{source:`department`,target:`Team`},{source:`title`,target:`Role hint`},{source:`groups`,target:`Zendesk groups`},{source:`manager`,target:`Approver`}],Re=[{source:`employeeNumber`,target:`Employee ID`},{source:`department`,target:`Department`},{source:`location`,target:`Office / region`},{source:`costCenter`,target:`Routing attribute`}],ze=[{id:`intune`,title:`Microsoft Intune`,desc:`Managed devices and ownership`},{id:`jamf`,title:`Jamf`,desc:`Apple device inventory`},{id:`servicenow`,title:`CMDB / ServiceNow`,desc:`Configuration items and owners`},{id:`saas`,title:`SaaS catalog`,desc:`Application assignments and licenses`},{id:`csv`,title:`CSV import`,desc:`One-time inventory upload`}],Be=[{source:`serialNumber`,target:`Asset ID`},{source:`assignedUser`,target:`Employee`},{source:`model`,target:`Product model`},{source:`status`,target:`Lifecycle status`}],Ve=[{id:`MBP-14-8821`,owner:`A. Chen`,model:`MacBook Pro 14"`},{id:`XPS-15-4410`,owner:`J. Patel`,model:`Dell XPS 15`},{id:`IPAD-9-1022`,owner:`M. Ortiz`,model:`iPad 9th gen`}],He=e.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`,J=e.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,Y=e.div`
  align-self: ${({$from:e})=>e===`user`?`flex-end`:`flex-start`};
  max-width: 85%;
  padding: 10px 12px;
  border-radius: 12px;
  background: ${({$from:e})=>e===`user`?O.blue100:O.white};
  border: 1px solid ${O.cardBorder};
  font-size: 13px;
  line-height: 18px;
  color: ${O.defaultFg};
`;function Ue(e,t,n){t?.(n),e()}function We({audience:e,step:t,provider:n,setProvider:r,tenant:i,setTenant:a,tested:o,setTested:s}){return t===0?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(V,{style:{marginBottom:12},children:e===`staff`?`Connect the identity provider used for agents and admins. Employee requesters use a separate path later.`:`Configure employee requester provisioning. You can reuse the same IdP, but this stays a distinct SCIM app/path from Team management.`}),(0,A.jsx)(N,{children:Ie.map(e=>(0,A.jsxs)(P,{type:`button`,$selected:n===e.id,onClick:()=>r(e.id),children:[(0,A.jsx)(F,{children:e.title}),(0,A.jsx)(I,{children:e.desc})]},e.id))})]}):t===1?(0,A.jsxs)(L,{children:[(0,A.jsxs)(H,{children:[`Zendesk creates a dedicated`,` `,(0,A.jsx)(`strong`,{children:e===`staff`?`staff`:`employee requester`}),` SCIM application so roles and rollout timing stay separate.`]}),(0,A.jsxs)(R,{children:[`Tenant / domain`,(0,A.jsx)(z,{value:i,onChange:e=>a(e.target.value),placeholder:`acme.okta.com or contoso.onmicrosoft.com`})]}),(0,A.jsxs)(R,{children:[`Authentication`,(0,A.jsxs)(B,{defaultValue:`oauth`,children:[(0,A.jsx)(`option`,{value:`oauth`,children:`OAuth / admin consent`}),(0,A.jsx)(`option`,{value:`token`,children:`SCIM bearer token`}),(0,A.jsx)(`option`,{value:`metadata`,children:`SAML metadata URL`})]})]}),(0,A.jsx)(V,{children:`Prototype stub: no live IdP call. Continue to simulate a successful connection test.`})]}):(0,A.jsxs)(L,{children:[(0,A.jsx)(H,{$tone:o?`success`:`warning`,children:o?`Connection verified for ${n||`IdP`}. SCIM base URL and SSO endpoints are ready to map.`:`Run a connection test before mapping attributes.`}),(0,A.jsxs)(K,{children:[(0,A.jsx)(q,{children:`✓ Discover SCIM service provider config`}),(0,A.jsx)(q,{children:`✓ Validate SSO redirect / ACS`}),(0,A.jsx)(q,{children:e===`staff`?`○ Scope sync to agents & admins groups`:`○ Scope sync to employee requester population`})]}),!o&&(0,A.jsx)(V,{children:`Use Continue to run the test. Soft failures can be retried without leaving the flow.`})]})}function X({rows:e,audience:t}){return(0,A.jsxs)(L,{children:[(0,A.jsxs)(V,{children:[`Map `,t,` directory attributes to Zendesk fields used for identity, visibility, and routing.`]}),(0,A.jsxs)(U,{children:[(0,A.jsxs)(W,{children:[(0,A.jsx)(De,{children:`IdP attribute`}),(0,A.jsx)(`span`,{}),(0,A.jsx)(De,{children:`Zendesk field`})]}),e.map(e=>(0,A.jsxs)(W,{children:[(0,A.jsx)(`span`,{children:e.source}),(0,A.jsx)(`span`,{"aria-hidden":`true`,children:`→`}),(0,A.jsxs)(B,{defaultValue:e.target,children:[(0,A.jsx)(`option`,{children:e.target}),(0,A.jsx)(`option`,{children:`Custom field…`}),(0,A.jsx)(`option`,{children:`Do not sync`})]})]},e.source))]})]})}function Ge({flowId:e,context:t,onClose:n,onCompleteTask:r,onOpenActionFlow:i}){let[a,o]=(0,w.useState)(0),[s,c]=(0,w.useState)(t.staffIdp||`okta`),[l,u]=(0,w.useState)(t.employeeIdp||`okta`),[d,f]=(0,w.useState)(`acme.okta.com`),[p,m]=(0,w.useState)(!1),[h,g]=(0,w.useState)(null),[_,v]=(0,w.useState)(`intune`),[y,b]=(0,w.useState)(null),[x,S]=(0,w.useState)(!1),[C,ee]=(0,w.useState)(`25`),te=t.channels?.slack||t.channels?.teams||t.channels?.email,T=(e,t)=>Ue(e,r,t);if(e===`team-method`)return(0,A.jsx)(M,{eyebrow:`Team management`,title:`How will agents and admins get access?`,subtitle:`Choose SCIM for automated staff provisioning, or invite people manually. Employee requesters are configured later in Invite employees.`,step:0,stepCount:1,onClose:n,primaryLabel:`Continue`,primaryDisabled:!h,onPrimary:e=>T(e,{staffMethod:h,markComplete:!0}),children:(0,A.jsxs)(N,{children:[(0,A.jsxs)(P,{type:`button`,$selected:h===`scim`,onClick:()=>g(`scim`),children:[(0,A.jsx)(F,{children:`SCIM provisioning`}),(0,A.jsx)(I,{children:`Sync agents and admins from your IdP with group-based roles.`})]}),(0,A.jsxs)(P,{type:`button`,$selected:h===`manual`,onClick:()=>g(`manual`),children:[(0,A.jsx)(F,{children:`Manual invites`}),(0,A.jsx)(I,{children:`Email invites and role assignment for a smaller staff team.`})]})]})});if(e===`team-scim`)return(0,A.jsx)(M,{eyebrow:`Team management · Staff SCIM`,title:a===0?`Choose your staff identity provider`:a===1?`Connect staff SCIM`:`Test the staff connection`,subtitle:`This connector is for agents and admins only.`,step:a,stepCount:3,onClose:n,onBack:a>0?()=>o(e=>e-1):void 0,primaryLabel:a===2&&!p?`Test connection`:a===2?`Save`:`Continue`,primaryDisabled:a===0&&!s,onPrimary:e=>{if(a<2){o(e=>e+1);return}if(!p){m(!0);return}T(e,{staffIdp:s,staffIdpConnected:!0,markComplete:!0})},children:(0,A.jsx)(We,{audience:`staff`,step:a,provider:s,setProvider:c,tenant:d,setTenant:f,tested:p,setTested:m})});if(e===`team-manual`)return(0,A.jsx)(M,{eyebrow:`Team management`,title:`Invite agents and admins`,subtitle:`Add staff by email. You can switch to SCIM later without redoing roles.`,onClose:n,primaryLabel:`Send invites`,onPrimary:e=>T(e,{staffMethod:`manual`,markComplete:!0}),children:(0,A.jsxs)(L,{children:[(0,A.jsxs)(R,{children:[`Email addresses`,(0,A.jsx)(z,{defaultValue:`agent@acme.com, admin@acme.com`})]}),(0,A.jsxs)(R,{children:[`Default role`,(0,A.jsxs)(B,{defaultValue:`agent`,children:[(0,A.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,A.jsx)(`option`,{value:`agent`,children:`Agent`}),(0,A.jsx)(`option`,{value:`light`,children:`Light agent`})]})]}),(0,A.jsx)(H,{children:`Manual path keeps Team management separate from employee requester invites.`})]})});if(e===`team-map`)return(0,A.jsx)(M,{eyebrow:`Team management`,title:`Map staff attributes and groups`,subtitle:`Drive roles, team membership, and routing from your directory.`,onClose:n,primaryLabel:`Save mapping`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsx)(X,{rows:Le,audience:`staff`})});if(e===`team-sso`)return(0,A.jsx)(M,{eyebrow:`Team management`,title:`Configure staff SSO`,subtitle:`Confirm agents can sign in before you expand the cohort.`,step:a,stepCount:2,onClose:n,onBack:a>0?()=>o(e=>e-1):void 0,primaryLabel:a===0?`Continue`:p?`Save`:`Test sign-in`,onPrimary:e=>{if(a===0){o(1);return}if(!p){m(!0);return}T(e,{markComplete:!0})},children:a===0?(0,A.jsxs)(L,{children:[(0,A.jsxs)(R,{children:[`SSO protocol`,(0,A.jsxs)(B,{defaultValue:`saml`,children:[(0,A.jsx)(`option`,{value:`saml`,children:`SAML`}),(0,A.jsx)(`option`,{value:`oidc`,children:`OpenID Connect`})]})]}),(0,A.jsxs)(R,{children:[`Metadata URL`,(0,A.jsx)(z,{defaultValue:`https://acme.okta.com/app/exk123/sso/saml/metadata`})]})]}):(0,A.jsx)(H,{$tone:p?`success`:void 0,children:p?`Test sign-in succeeded for your pilot admin account.`:`Open a private window and sign in as a pilot agent to verify SSO.`})});if(e===`team-create`)return(0,A.jsx)(M,{eyebrow:`Team management`,title:`Create or sync service teams`,subtitle:`These teams fulfill employee requests — IT, HR, Facilities, and more.`,onClose:n,primaryLabel:`Save teams`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsx)(N,{children:[`IT Service Desk`,`HR Services`,`Facilities`,`Access & Identity`].map(e=>(0,A.jsxs)(P,{type:`button`,$selected:!0,children:[(0,A.jsx)(F,{children:e}),(0,A.jsx)(I,{children:`Synced from directory group or created locally`})]},e))})});if(e===`team-roles`)return(0,A.jsx)(M,{eyebrow:`Team management`,title:`Assign roles and permissions`,onClose:n,primaryLabel:`Save roles`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsxs)(U,{children:[(0,A.jsxs)(W,{children:[(0,A.jsx)(`strong`,{children:`Group`}),(0,A.jsx)(`span`,{}),(0,A.jsx)(`strong`,{children:`Role`})]}),[[`zd-admins`,`Admin`],[`zd-it-agents`,`Agent`],[`zd-hr-agents`,`Agent`],[`zd-approvers`,`Light agent`]].map(([e,t])=>(0,A.jsxs)(W,{children:[(0,A.jsx)(`span`,{children:e}),(0,A.jsx)(`span`,{children:`→`}),(0,A.jsx)(`span`,{children:t})]},e))]})});if(e===`team-pilot`)return(0,A.jsx)(M,{eyebrow:`Team management`,title:`Test with a small staff group`,onClose:n,primaryLabel:`Mark pilot complete`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsxs)(L,{children:[(0,A.jsxs)(R,{children:[`Pilot group size`,(0,A.jsxs)(B,{value:C,onChange:e=>ee(e.target.value),children:[(0,A.jsx)(`option`,{value:`5`,children:`5 people`}),(0,A.jsx)(`option`,{value:`15`,children:`15 people`}),(0,A.jsx)(`option`,{value:`25`,children:`25 people`})]})]}),(0,A.jsxs)(K,{children:[(0,A.jsx)(q,{children:`✓ Sign-in works via SSO`}),(0,A.jsx)(q,{children:`✓ Correct teams and roles applied`}),(0,A.jsx)(q,{children:`✓ Sample ticket visible to agents`})]})]})});if(e===`channel-help-center`||e===`channel-email`||e===`channel-slack`||e===`channel-teams`){let t={"channel-help-center":{title:`Configure Help Center`,eyebrow:`Employee channels`,optional:!1},"channel-email":{title:`Connect employee support email`,eyebrow:`Employee channels · Optional`,optional:!0},"channel-slack":{title:`Connect Slack for employees`,eyebrow:`Employee channels · Optional`,optional:!0},"channel-teams":{title:`Connect Microsoft Teams`,eyebrow:`Employee channels · Optional`,optional:!0}}[e],i=e===`channel-help-center`,s=i?2:3;return(0,A.jsxs)(M,{eyebrow:t.eyebrow,title:a===0?t.title:a===1?`Authorize and set routing`:`Send a test message`,subtitle:t.optional?`Skip if this channel is not applicable for your launch.`:`Brand and publish the employee self-service portal.`,step:a,stepCount:s,onClose:n,onBack:a>0?()=>o(e=>e-1):void 0,skipLabel:t.optional?`Not applicable`:void 0,onSkip:t.optional?t=>{r?.({markSkipped:!0,channels:{[e.replace(`channel-`,``)]:!1}}),t()}:void 0,primaryLabel:a===s-1?`Save channel`:`Continue`,onPrimary:t=>{if(a<s-1){o(e=>e+1);return}let n=e.replace(`channel-`,``);T(t,{markComplete:!0,channels:{[n===`help-center`?`helpCenter`:n]:!0}})},children:[i&&a===0&&(0,A.jsxs)(L,{children:[(0,A.jsxs)(R,{children:[`Help Center name`,(0,A.jsx)(z,{defaultValue:`Acme Employee Help`})]}),(0,A.jsxs)(R,{children:[`Brand color`,(0,A.jsx)(z,{defaultValue:`#03363D`})]}),(0,A.jsx)(V,{children:`Employees use this portal to browse knowledge and submit requests.`})]}),i&&a===1&&(0,A.jsx)(H,{$tone:`success`,children:`Help Center draft is ready. Publish when your request catalog has at least one live form.`}),!i&&a===0&&(0,A.jsxs)(L,{children:[(0,A.jsx)(V,{children:`Connector-style setup: pick workspace, grant bot permissions, then choose default routing — without leaving Launchpad.`}),(0,A.jsxs)(R,{children:[e===`channel-email`?`Support address`:`Workspace / tenant`,(0,A.jsx)(z,{defaultValue:e===`channel-email`?`help@employees.acme.com`:e===`channel-slack`?`acme.slack.com`:`acme.onmicrosoft.com`})]}),e!==`channel-email`&&(0,A.jsx)(H,{children:`OAuth consent is stubbed in this prototype — Continue simulates approval.`})]}),!i&&a===1&&(0,A.jsxs)(L,{children:[(0,A.jsxs)(R,{children:[`Default fulfillment team`,(0,A.jsxs)(B,{defaultValue:`it`,children:[(0,A.jsx)(`option`,{value:`it`,children:`IT Service Desk`}),(0,A.jsx)(`option`,{value:`hr`,children:`HR Services`}),(0,A.jsx)(`option`,{value:`triage`,children:`Central triage`})]})]}),(0,A.jsxs)(R,{children:[`Notify channel (optional)`,(0,A.jsx)(z,{defaultValue:`#employee-help`})]})]}),!i&&a===2&&(0,A.jsxs)(H,{$tone:`success`,children:[`Test `,e===`channel-email`?`email`:`message`,` delivered. Employees can reach this channel once you launch.`]})]})}if(e===`channel-preview`)return(0,A.jsx)(M,{eyebrow:`Employee channels`,title:`Preview the employee experience`,subtitle:`A lightweight look at how requests appear across configured channels.`,onClose:n,primaryLabel:`Looks good`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsxs)(He,{children:[(0,A.jsxs)(G,{children:[(0,A.jsx)(V,{style:{marginBottom:8},children:(0,A.jsx)(`strong`,{children:`Help Center`})}),(0,A.jsxs)(J,{children:[(0,A.jsx)(Y,{$from:`user`,children:`I need a laptop replacement`}),(0,A.jsx)(Y,{$from:`agent`,children:`Choose your assigned device, tell us why you need a replacement, then pick from available models.`})]})]}),(0,A.jsxs)(G,{children:[(0,A.jsx)(V,{style:{marginBottom:8},children:(0,A.jsx)(`strong`,{children:`Slack / Teams`})}),(0,A.jsxs)(J,{children:[(0,A.jsx)(Y,{$from:`user`,children:`/zendesk password reset`}),(0,A.jsx)(Y,{$from:`agent`,children:`I can help with that — verify your identity, then I’ll open a request for Access & Identity.`})]})]})]})});if(e===`assets-connect`)return(0,A.jsx)(M,{eyebrow:`Assets and applications`,title:`Connect asset and SaaS sources`,subtitle:`Inventory powers assigned-device fields on request forms.`,step:a,stepCount:2,onClose:n,onBack:a>0?()=>o(e=>e-1):void 0,primaryLabel:a===0?`Continue`:`Connect source`,primaryDisabled:a===0&&!_,onPrimary:e=>{if(a===0){o(1);return}T(e,{assetSource:_,assetsConnected:!0,markComplete:!0})},children:a===0?(0,A.jsx)(N,{children:ze.map(e=>(0,A.jsxs)(P,{type:`button`,$selected:_===e.id,onClick:()=>v(e.id),children:[(0,A.jsx)(F,{children:e.title}),(0,A.jsx)(I,{children:e.desc})]},e.id))}):(0,A.jsxs)(L,{children:[(0,A.jsxs)(R,{children:[`Connection name`,(0,A.jsx)(z,{defaultValue:`${_} · Production`})]}),(0,A.jsxs)(R,{children:[`Auth method`,(0,A.jsxs)(B,{defaultValue:`oauth`,children:[(0,A.jsx)(`option`,{value:`oauth`,children:`OAuth / admin consent`}),(0,A.jsx)(`option`,{value:`api`,children:`API token`}),(0,A.jsx)(`option`,{value:`upload`,children:`File upload`})]})]}),(0,A.jsx)(V,{children:`Stubbed connector — no live inventory API calls in this prototype.`})]})});if(e===`assets-sync`)return(0,A.jsx)(M,{eyebrow:`Assets and applications`,title:`Import or sync inventory`,onClose:n,primaryLabel:`Start sync`,onPrimary:e=>T(e,{assetsSynced:!0,markComplete:!0}),children:(0,A.jsxs)(L,{children:[(0,A.jsx)(H,{children:`Sync scope: active devices + SaaS assignments for employees in scope.`}),(0,A.jsxs)(U,{children:[(0,A.jsxs)(W,{children:[(0,A.jsx)(`strong`,{children:`Sample record`}),(0,A.jsx)(`span`,{}),(0,A.jsx)(`strong`,{children:`Owner`})]}),Ve.map(e=>(0,A.jsxs)(W,{children:[(0,A.jsxs)(`span`,{children:[e.id,` · `,e.model]}),(0,A.jsx)(`span`,{}),(0,A.jsx)(`span`,{children:e.owner})]},e.id))]})]})});if(e===`assets-validate`)return(0,A.jsxs)(M,{eyebrow:`Assets and applications`,title:`Review ownership and fields`,onClose:n,primaryLabel:`Confirm mapping`,onPrimary:e=>T(e,{markComplete:!0}),children:[(0,A.jsx)(X,{rows:Be,audience:`asset`}),(0,A.jsx)(H,{style:{marginTop:12},children:`Assigned assets (inventory) stay distinct from replacement product option lists used on forms.`})]});if(e===`catalog-create`)return(0,A.jsx)(M,{eyebrow:`Request catalog`,title:`Create request types and services`,onClose:n,primaryLabel:`Save request types`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsx)(N,{children:[[`IT support`,`Troubleshoot devices, apps, and access`],[`Access request`,`Software and permission requests`],[`Equipment`,`Laptops, peripherals, and replacements`],[`HR question`,`Policies and people services`]].map(([e,t])=>(0,A.jsxs)(P,{type:`button`,$selected:!0,children:[(0,A.jsx)(F,{children:e}),(0,A.jsx)(I,{children:t})]},e))})});if(e===`catalog-forms`)return(0,A.jsx)(M,{eyebrow:`Request catalog`,title:`Configure forms and required fields`,onClose:n,primaryLabel:`Save forms`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsxs)(L,{children:[(0,A.jsxs)(R,{children:[`Form`,(0,A.jsxs)(B,{defaultValue:`it`,children:[(0,A.jsx)(`option`,{value:`it`,children:`Troubleshoot an IT issue`}),(0,A.jsx)(`option`,{value:`access`,children:`Request access`}),(0,A.jsx)(`option`,{value:`hr`,children:`Ask HR`})]})]}),(0,A.jsxs)(K,{children:[(0,A.jsx)(q,{children:`✓ Required fields and helper text`}),(0,A.jsx)(q,{children:`✓ Visibility by department`}),(0,A.jsx)(q,{children:`✓ Default owning team`})]}),(0,A.jsx)(V,{children:`Non-asset forms stay unblocked even if inventory is not connected yet.`})]})});if(e===`catalog-asset-form`){let e=!t.assetsConnected;return(0,A.jsx)(M,{eyebrow:`Request catalog · Optional`,title:`Configure an asset-related form`,subtitle:`Example: laptop replacement`,onClose:n,skipLabel:`Skip for now`,onSkip:e=>{r?.({markSkipped:!0}),e()},primaryLabel:e?`Continue without device picker`:`Save form`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsxs)(L,{children:[e?(0,A.jsx)(H,{$tone:`warning`,children:`Connect your asset source to select an employee’s assigned device. You can still build the rest of this form — device selection stays unavailable until inventory is connected.`}):(0,A.jsx)(H,{$tone:`success`,children:`Asset source connected — assigned devices can populate the form picker.`}),(0,A.jsxs)(R,{children:[`Form fields`,(0,A.jsxs)(K,{children:[(0,A.jsxs)(q,{children:[e?`○`:`✓`,` Assigned device (from inventory)`]}),(0,A.jsx)(q,{children:`✓ Reason for replacement`}),(0,A.jsx)(q,{children:`✓ Preferred model options (product list, not inventory)`})]})]})]})})}if(e===`workflow-templates`)return x?(0,A.jsx)(Fe,{templateId:y,onClose:()=>{S(!1),n?.()},onComplete:()=>{S(!1),r?.({markComplete:!0}),n?.()}}):(0,A.jsx)(M,{eyebrow:`Workflows and fulfillment`,title:`Start from a workflow template`,subtitle:`Clicking a template opens the advanced action flow creator with the prompt preloaded.`,onClose:n,primaryLabel:`Open selected template`,primaryDisabled:!y,onPrimary:()=>{S(!0),i?.(y)},children:(0,A.jsxs)(N,{children:[(0,A.jsxs)(P,{type:`button`,$selected:y===`it-troubleshoot`,onClick:()=>b(`it-troubleshoot`),children:[(0,A.jsx)(F,{children:`Troubleshoot an IT issue`}),(0,A.jsx)(I,{children:`Classify, enrich with device context, route, escalate.`})]}),(0,A.jsxs)(P,{type:`button`,$selected:y===`laptop-replacement`,onClick:()=>b(`laptop-replacement`),children:[(0,A.jsx)(F,{children:`Request a laptop replacement`}),(0,A.jsx)(I,{children:`Assigned asset → options → approvals → procurement.`})]})]})});if(e===`workflow-routing`)return(0,A.jsx)(M,{eyebrow:`Workflows and fulfillment`,title:`Configure routing and approvals`,onClose:n,primaryLabel:`Save routing`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsxs)(L,{children:[(0,A.jsxs)(He,{children:[(0,A.jsxs)(R,{children:[`Default priority`,(0,A.jsxs)(B,{defaultValue:`normal`,children:[(0,A.jsx)(`option`,{value:`low`,children:`Low`}),(0,A.jsx)(`option`,{value:`normal`,children:`Normal`}),(0,A.jsx)(`option`,{value:`high`,children:`High`})]})]}),(0,A.jsxs)(R,{children:[`Escalation after`,(0,A.jsxs)(B,{defaultValue:`4h`,children:[(0,A.jsx)(`option`,{value:`2h`,children:`2 business hours`}),(0,A.jsx)(`option`,{value:`4h`,children:`4 business hours`}),(0,A.jsx)(`option`,{value:`1d`,children:`1 business day`})]})]})]}),(0,A.jsxs)(R,{children:[`Manager approval required for`,(0,A.jsxs)(B,{defaultValue:`equipment`,children:[(0,A.jsx)(`option`,{value:`equipment`,children:`Equipment over $500`}),(0,A.jsx)(`option`,{value:`access`,children:`Access to sensitive systems`}),(0,A.jsx)(`option`,{value:`none`,children:`No automatic approval`})]})]})]})});if(e===`workflow-test`)return(0,A.jsx)(M,{eyebrow:`Workflows and fulfillment`,title:`Test a fulfillment path`,step:a,stepCount:2,onClose:n,onBack:a>0?()=>o(e=>e-1):void 0,primaryLabel:a===0?`Run test`:p?`Mark complete`:`Retry test`,onPrimary:e=>{if(a===0){o(1),m(!0);return}if(!p){m(!0);return}T(e,{markComplete:!0})},secondaryLabel:a===1&&p?`Simulate failure`:void 0,onSecondary:a===1?()=>{m(!1)}:void 0,children:a===0?(0,A.jsx)(V,{children:`We’ll submit a sample “Troubleshoot an IT issue” request.`}):p?(0,A.jsx)(H,{$tone:`success`,children:`Test succeeded — routed to IT Service Desk with Normal priority.`}):(0,A.jsx)(H,{$tone:`warning`,children:`Test failed — no matching group for routing. Adjust and retry.`})});if(e===`ai-knowledge`)return(0,A.jsx)(M,{eyebrow:`AI agents`,title:`Connect approved knowledge`,onClose:n,primaryLabel:`Connect sources`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsx)(N,{children:[`Help Center articles`,`Approved Confluence spaces`,`Policy PDFs`].map(e=>(0,A.jsxs)(P,{type:`button`,$selected:!0,children:[(0,A.jsx)(F,{children:e}),(0,A.jsx)(I,{children:`Synced for grounded answers`})]},e))})});if(e===`ai-configure`)return(0,A.jsx)(M,{eyebrow:`AI agents`,title:`Configure your AI agent`,onClose:n,primaryLabel:`Save agent`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsxs)(L,{children:[(0,A.jsxs)(R,{children:[`Agent name`,(0,A.jsx)(z,{defaultValue:`Acme Employee Assistant`})]}),(0,A.jsxs)(R,{children:[`Tone`,(0,A.jsxs)(B,{defaultValue:`supportive`,children:[(0,A.jsx)(`option`,{value:`supportive`,children:`Supportive and clear`}),(0,A.jsx)(`option`,{value:`brief`,children:`Brief and direct`})]})]}),(0,A.jsxs)(R,{children:[`Escalate when`,(0,A.jsxs)(B,{defaultValue:`unsure`,children:[(0,A.jsx)(`option`,{value:`unsure`,children:`Confidence is low`}),(0,A.jsx)(`option`,{value:`sensitive`,children:`Topic is HR-sensitive`}),(0,A.jsx)(`option`,{value:`always-access`,children:`Always for access requests`})]})]})]})});if(e===`ai-test`)return(0,A.jsx)(M,{eyebrow:`AI agents`,title:`Test common and edge-case requests`,onClose:n,primaryLabel:`Mark tests complete`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsx)(G,{children:(0,A.jsxs)(J,{children:[(0,A.jsx)(Y,{$from:`user`,children:`How do I reset my VPN password?`}),(0,A.jsx)(Y,{$from:`agent`,children:`Here’s the approved reset path — and I’ll open a ticket if it still fails after these steps.`}),(0,A.jsx)(Y,{$from:`user`,children:`Can you approve my laptop upgrade?`}),(0,A.jsx)(Y,{$from:`agent`,children:`I can’t approve that — I’ll start a laptop replacement request for your manager.`})]})})});if(e===`ai-deploy`){let e=!te,r=e?3:2;return(0,A.jsxs)(M,{eyebrow:`AI agents`,title:e?a===0?`Connect a channel before deploy`:a===1?`Authorize channel for AI`:`Deploy AI agent`:a===0?`Choose deployment channels`:`Deploy AI agent`,subtitle:e?`Slack/Teams were not configured in Employee channels — we’ll include integration here.`:`Channels already configured — deploy the agent only.`,step:a,stepCount:r,onClose:n,onBack:a>0?()=>o(e=>e-1):void 0,primaryLabel:a===r-1?`Deploy`:`Continue`,onPrimary:t=>{if(a<r-1){o(e=>e+1);return}T(t,{markComplete:!0,channels:e?{slack:!0}:void 0})},children:[e&&a===0&&(0,A.jsxs)(N,{children:[(0,A.jsxs)(P,{type:`button`,$selected:!0,children:[(0,A.jsx)(F,{children:`Slack`}),(0,A.jsx)(I,{children:`Install bot and deploy answers in-channel`})]}),(0,A.jsxs)(P,{type:`button`,children:[(0,A.jsx)(F,{children:`Microsoft Teams`}),(0,A.jsx)(I,{children:`Deploy as a Teams app`})]}),(0,A.jsxs)(P,{type:`button`,children:[(0,A.jsx)(F,{children:`Email`}),(0,A.jsx)(I,{children:`Suggest replies on inbound employee email`})]})]}),e&&a===1&&(0,A.jsx)(H,{children:`Authorize the AI agent bot with the same workspace used for requests.`}),(e&&a===2||!e&&a===0)&&(0,A.jsxs)(K,{children:[(0,A.jsxs)(q,{children:[`✓ Slack `,t.channels?.slack?`(already connected)`:``]}),(0,A.jsxs)(q,{children:[`✓ Teams `,t.channels?.teams?`(already connected)`:``]}),(0,A.jsxs)(q,{children:[`✓ Email `,t.channels?.email?`(already connected)`:``]})]}),!e&&a===1&&(0,A.jsx)(H,{$tone:`success`,children:`AI agent deployed to your connected employee channels.`}),e&&a===2&&(0,A.jsx)(H,{$tone:`success`,children:`Channel connected and AI agent deployed.`})]})}return e===`invite-method`?(0,A.jsxs)(M,{eyebrow:`Invite employees and launch`,title:`How will employee requesters get access?`,subtitle:`This path is separate from Team management, even if you reuse the same IdP.`,onClose:n,primaryLabel:`Continue`,primaryDisabled:!h,onPrimary:e=>T(e,{employeeMethod:h,markComplete:!0}),children:[(0,A.jsxs)(N,{children:[(0,A.jsxs)(P,{type:`button`,$selected:h===`scim`,onClick:()=>g(`scim`),children:[(0,A.jsx)(F,{children:`Employee SCIM`}),(0,A.jsx)(I,{children:`Distinct SCIM app for requesters — not the staff provisioning app.`})]}),(0,A.jsxs)(P,{type:`button`,$selected:h===`other`,onClick:()=>g(`other`),children:[(0,A.jsx)(F,{children:`CSV, directory sync, or email`}),(0,A.jsx)(I,{children:`Import or invite employees without SCIM.`})]})]}),t.staffIdpConnected&&(0,A.jsx)(H,{style:{marginTop:12},children:`Staff IdP is already connected. You can reuse it for employees while keeping a separate SCIM application and attribute map.`})]}):e===`invite-scim`?(0,A.jsx)(M,{eyebrow:`Invite employees · Employee SCIM`,title:a===0?`Choose IdP for employee requesters`:a===1?`Configure employee SCIM app`:`Test employee provisioning`,subtitle:`Separate from agents and admins.`,step:a,stepCount:3,onClose:n,onBack:a>0?()=>o(e=>e-1):void 0,primaryLabel:a===2&&!p?`Test connection`:a===2?`Save`:`Continue`,onPrimary:e=>{if(a<2){o(e=>e+1);return}if(!p){m(!0);return}T(e,{employeeIdp:l,employeeIdpConnected:!0,markComplete:!0})},children:(0,A.jsx)(We,{audience:`employees`,step:a,provider:l,setProvider:u,tenant:d,setTenant:f,tested:p,setTested:m})}):e===`invite-other`?(0,A.jsx)(M,{eyebrow:`Invite employees`,title:`Import or invite employee requesters`,onClose:n,primaryLabel:`Continue`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsxs)(N,{children:[(0,A.jsxs)(P,{type:`button`,$selected:!0,children:[(0,A.jsx)(F,{children:`CSV import`}),(0,A.jsx)(I,{children:`Upload email, name, department`})]}),(0,A.jsxs)(P,{type:`button`,children:[(0,A.jsx)(F,{children:`Email invites`}),(0,A.jsx)(I,{children:`Send Help Center invite links`})]})]})}):e===`invite-map`?(0,A.jsx)(M,{eyebrow:`Invite employees`,title:`Map employee attributes`,onClose:n,primaryLabel:`Save mapping`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsx)(X,{rows:Re,audience:`employee`})}):e===`invite-signin`?(0,A.jsx)(M,{eyebrow:`Invite employees · Optional`,title:`Configure employee sign-in`,onClose:n,skipLabel:`Not applicable`,onSkip:e=>{r?.({markSkipped:!0}),e()},primaryLabel:`Save sign-in`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsx)(L,{children:(0,A.jsxs)(R,{children:[`Authentication`,(0,A.jsxs)(B,{defaultValue:`sso`,children:[(0,A.jsx)(`option`,{value:`sso`,children:`Employee SSO`}),(0,A.jsx)(`option`,{value:`hc`,children:`Help Center password`})]})]})})}):e===`invite-pilot`?(0,A.jsx)(M,{eyebrow:`Invite employees`,title:`Pilot with a small employee group`,onClose:n,primaryLabel:`Pilot ready`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsxs)(K,{children:[(0,A.jsx)(q,{children:`✓ Pilot employees can sign in`}),(0,A.jsx)(q,{children:`✓ Channels show the right request options`}),(0,A.jsx)(q,{children:`✓ Sample requests route correctly`})]})}):e===`invite-launch`?(0,A.jsx)(M,{eyebrow:`Invite employees and launch`,title:`Expand rollout and communicate launch`,onClose:n,primaryLabel:`Launch Employee Service`,onPrimary:e=>T(e,{markComplete:!0,launched:!0}),children:(0,A.jsxs)(L,{children:[(0,A.jsx)(H,{$tone:`success`,children:`You’re ready to expand beyond the pilot. Share how employees get help and which request types are live.`}),(0,A.jsxs)(R,{children:[`Launch announcement`,(0,A.jsx)(z,{defaultValue:`Employee Help is live in Slack, Teams, and the Help Center.`})]})]})}):(0,A.jsx)(M,{title:`Task`,subtitle:`Flow “${e}” is stubbed.`,onClose:n,primaryLabel:`Mark complete`,onPrimary:e=>T(e,{markComplete:!0}),children:(0,A.jsx)(V,{children:`This task completes for prototype navigation.`})})}var Ke=a`
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
`,qe=e.article`
  box-sizing: border-box;
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: 28px 40px 48px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 768px) {
    padding: 24px 16px 48px;
  }
`,Je=e.header`
  display: flex;
  flex-direction: column;
  gap: 8px;
  animation: ${Ke} 0.45s ${k} both;
`,Ye=e.p`
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${O.eyebrowFg};
`,Xe=e.h1`
  margin: 0;
  font-size: 28px;
  line-height: 36px;
  font-weight: 600;
  letter-spacing: 0.2px;
  color: ${O.defaultFg};
`,Ze=e.p`
  margin: 0;
  max-width: 640px;
  font-size: 15px;
  line-height: 22px;
  color: ${O.descFg};
`,Qe=e.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`,$e=e.div`
  flex: 1;
  min-width: 160px;
  height: 8px;
  border-radius: 99px;
  background: ${O.cardBorderSubtle};
  overflow: hidden;
`,et=e.div`
  height: 100%;
  width: ${({$pct:e})=>`${e}%`};
  background: ${O.successFg};
  border-radius: 99px;
  transition: width 0.35s ${k};
`,tt=e.span`
  font-size: 13px;
  font-weight: 600;
  color: ${O.defaultFg};
  white-space: nowrap;
`,nt=e.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,rt=e.section`
  border: 1px solid ${O.cardBorder};
  border-radius: 16px;
  background: ${O.white};
  overflow: hidden;
  animation: ${Ke} 0.5s ${k} both;
  animation-delay: ${({$index:e})=>`${e*40}ms`};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,it=e.button`
  width: 100%;
  display: grid;
  grid-template-columns: 36px 1fr auto auto;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
  border: none;
  background: ${({$open:e})=>e?O.blue100:O.white};
  border-left: 4px solid
    ${({$status:e})=>e===E.COMPLETE?O.successFg:e===E.IN_PROGRESS?O.blue600:`transparent`};
  cursor: pointer;
  text-align: left;
  color: inherit;
  font: inherit;

  @media (max-width: 640px) {
    grid-template-columns: 36px 1fr auto;
    grid-template-rows: auto auto;
  }
`,at=e.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({$done:e})=>e?O.green100:O.subtleBg};
  color: ${({$done:e})=>e?O.successFg:O.defaultFg};

  svg {
    width: 16px;
    height: 16px;
  }
`,ot=e.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,st=e.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  color: ${O.defaultFg};
`,ct=e.span`
  font-size: 13px;
  line-height: 18px;
  color: ${O.descFg};
`,lt=e.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;

  @media (max-width: 640px) {
    grid-column: 2;
    align-items: flex-start;
  }
`,ut=e.span`
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 10px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 600;
  background: ${({$status:e})=>e===E.COMPLETE?O.green100:e===E.IN_PROGRESS?O.blue100:O.subtleBg};
  color: ${({$status:e})=>e===E.COMPLETE?O.successFg:e===E.IN_PROGRESS?O.linkFg:O.optionalFg};
`,dt=e.span`
  font-size: 12px;
  color: ${O.descFg};
`,ft=e.span`
  display: inline-flex;
  color: ${O.descFg};
  transform: rotate(${({$open:e})=>e?180:0}deg);
  transition: transform 0.2s ease;

  svg {
    width: 16px;
    height: 16px;
  }
`,pt=e.div`
  display: ${({$open:e})=>e?`flex`:`none`};
  flex-direction: column;
  gap: 12px;
  padding: 0 20px 20px;
  border-top: 1px solid ${O.cardBorderSubtle};
  background: ${O.white};
`,Z=e.p`
  margin: 12px 0 0;
  font-size: 13px;
  line-height: 18px;
  color: ${O.descFg};
`,mt=e.p`
  margin: 0;
  font-size: 13px;
  line-height: 18px;
  color: ${O.defaultFg};

  strong {
    font-weight: 600;
  }
`,ht=e.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid ${O.cardBorder};
  border-radius: 12px;
  overflow: hidden;
`,gt=e.li`
  display: grid;
  grid-template-columns: 24px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid ${O.cardBorderSubtle};
  background: ${({$done:e})=>e?`rgba(240, 243, 227, 0.35)`:O.white};

  &:last-child {
    border-bottom: none;
  }
`,_t=e.span`
  display: inline-flex;
  color: ${({$done:e})=>e?O.successFg:O.cardBorder};

  svg {
    width: 18px;
    height: 18px;
  }
`,vt=e.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`,yt=e.span`
  font-size: 14px;
  font-weight: 600;
  color: ${O.defaultFg};
`,bt=e.span`
  font-size: 12px;
  color: ${O.descFg};
`,Q=e.button`
  height: 32px;
  padding: 0 12px;
  border-radius: 99px;
  border: none;
  background: ${O.emphasis};
  color: ${O.white};
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background: #1f2120;
  }

  &[data-variant='basic'] {
    background: transparent;
    color: ${O.emphasis};
    border: 1px solid ${O.inputBorder};
  }
`,$=e.span`
  display: inline-flex;
  margin-left: 8px;
  height: 20px;
  padding: 0 7px;
  align-items: center;
  border-radius: 99px;
  background: ${O.subtleBg};
  color: ${O.descFg};
  font-size: 11px;
  font-weight: 600;
  vertical-align: middle;
`,xt={[T.TEAM]:C,[T.CHANNELS]:x,[T.ASSETS]:ee,[T.CATALOG]:S,[T.WORKFLOWS]:g,[T.AI]:b,[T.INVITE]:C};function St(e){switch(e){case E.COMPLETE:return`Complete`;case E.IN_PROGRESS:return`In progress`;case E.OPTIONAL:return`Optional`;case E.SKIPPED:return`Skipped`;default:return`Not started`}}function Ct(){return(0,A.jsx)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 18 18`,"aria-hidden":`true`,children:(0,A.jsx)(`circle`,{cx:`9`,cy:`9`,r:`7`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})}function wt(){let[e,t]=(0,w.useState)(null),[n,r]=(0,w.useState)(()=>new Set),[i,a]=(0,w.useState)(()=>new Set),[o,s]=(0,w.useState)(null),[c,l]=(0,w.useState)({staffMethod:null,employeeMethod:null,staffIdp:null,employeeIdp:null,staffIdpConnected:!1,employeeIdpConnected:!1,assetsConnected:!1,assetsSynced:!1,channels:{helpCenter:!1,email:!1,slack:!1,teams:!1},launched:!1}),u=(0,w.useMemo)(()=>ae(n,i,c),[n,i,c]),d=u.total?Math.round(u.done/u.total*100):0,f=(e,t={})=>{l(e=>{let n={...e,channels:{...e.channels}};return t.staffMethod&&(n.staffMethod=t.staffMethod),t.employeeMethod&&(n.employeeMethod=t.employeeMethod),t.staffIdp&&(n.staffIdp=t.staffIdp),t.employeeIdp&&(n.employeeIdp=t.employeeIdp),t.staffIdpConnected&&(n.staffIdpConnected=!0),t.employeeIdpConnected&&(n.employeeIdpConnected=!0),t.assetsConnected&&(n.assetsConnected=!0),t.assetsSynced&&(n.assetsSynced=!0),t.launched&&(n.launched=!0),t.channels&&(n.channels={...n.channels,...t.channels}),n}),t.markSkipped?a(t=>new Set(t).add(e)):t.markComplete!==!1&&r(t=>new Set(t).add(e))};return(0,A.jsxs)(qe,{"data-launchpad":`es-account-onboarding`,children:[(0,A.jsxs)(Je,{children:[(0,A.jsx)(Ye,{children:`Employee Service · Account onboarding`}),(0,A.jsx)(Xe,{children:`Account onboarding Launchpad`}),(0,A.jsx)(Ze,{children:`Welcome — set up Employee Service so your team can fulfill requests and employees can get help where they work. Collections are ordered recommendations; work independently unless a task shows a real prerequisite.`}),(0,A.jsxs)(Qe,{children:[(0,A.jsxs)(tt,{children:[u.done,` of `,u.total,` required tasks`]}),(0,A.jsx)($e,{"aria-hidden":`true`,children:(0,A.jsx)(et,{$pct:d})}),(0,A.jsxs)(tt,{children:[d,`%`]})]})]}),(0,A.jsx)(nt,{children:ne.map((r,a)=>{let o=re(r,n,i,c),l=e===r.id,u=D(r,c),d=ie(r,n,i,c),f=xt[r.id]||g,m=u.filter(e=>n.has(e.id)||i.has(e.id)).length;return(0,A.jsxs)(rt,{$index:a,children:[(0,A.jsxs)(it,{type:`button`,$open:l,$status:o,"aria-expanded":l,onClick:()=>t(l?null:r.id),children:[(0,A.jsx)(at,{$done:o===E.COMPLETE,children:o===E.COMPLETE?(0,A.jsx)(v,{}):(0,A.jsx)(f,{})}),(0,A.jsxs)(ot,{children:[(0,A.jsxs)(st,{children:[r.order,`. `,r.title]}),(0,A.jsx)(ct,{children:r.outcome})]}),(0,A.jsxs)(lt,{children:[(0,A.jsx)(ut,{$status:o,children:St(o)}),(0,A.jsxs)(dt,{children:[m,`/`,u.length,` · `,r.effort]})]}),(0,A.jsx)(ft,{$open:l,"aria-hidden":`true`,children:(0,A.jsx)(p,{})})]}),(0,A.jsxs)(pt,{$open:l,children:[(0,A.jsx)(Z,{children:r.helper}),d&&(0,A.jsxs)(mt,{children:[(0,A.jsx)(`strong`,{children:`Next:`}),` `,d.title]}),(0,A.jsx)(ht,{children:u.map(e=>{let t=n.has(e.id),a=i.has(e.id);return(0,A.jsxs)(gt,{$done:t||a,children:[(0,A.jsx)(_t,{$done:t||a,children:t||a?(0,A.jsx)(v,{}):Ct()}),(0,A.jsxs)(vt,{children:[(0,A.jsxs)(yt,{children:[e.title,e.optional&&(0,A.jsx)($,{children:`Optional`}),a&&(0,A.jsx)($,{children:`Skipped`}),e.softBlock===`assets`&&!c.assetsConnected&&(0,A.jsx)($,{children:`Needs assets`})]}),(0,A.jsx)(bt,{children:e.helper})]}),!t&&!a?(0,A.jsx)(Q,{type:`button`,onClick:()=>s({flowId:e.flow,taskId:e.id,collectionId:r.id}),children:`Start`}):(0,A.jsx)(Q,{type:`button`,"data-variant":`basic`,onClick:()=>s({flowId:e.flow,taskId:e.id,collectionId:r.id}),children:`Review`})]},e.id)})})]})]},r.id)})}),c.launched&&(0,A.jsx)(Z,{as:`div`,style:{padding:16,borderRadius:12,background:O.green100},children:`Employee Service is marked launched for this prototype session. Reset by refreshing the page.`}),o&&(0,A.jsx)(Ge,{flowId:o.flowId,context:c,onClose:()=>s(null),onCompleteTask:e=>{f(o.taskId,e||{markComplete:!0})}})]})}var Tt={...l,borderRadii:{...l.borderRadii,sm:`4px`,md:`8px`,lg:`16px`}},Et=o`
  html, body, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    min-height: 100%;
    background: ${O.canvas};
  }

  #root {
    height: 100dvh;
  }
`,Dt=e.div`
  display: flex;
  flex-direction: column;
  height: 100dvh;
  width: 100%;
  overflow: hidden;
  background: ${O.canvas};
`,Ot=e.div`
  display: flex;
  flex: 1;
  min-height: 0;
  width: 100%;
`,kt=e.nav`
  display: flex;
  flex-shrink: 0;
`,At=e.main`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin-top: 4px;
  background: ${O.canvas};
  box-shadow: 0 0 4px rgba(10, 13, 14, 0.16);
  border-radius: 8px 0 0 0;
  overflow: auto;

  @media (max-width: 768px) {
    margin-top: 0;
    border-radius: 0;
  }
`,jt=e.div`
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 900;
  max-width: 220px;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(47, 49, 48, 0.92);
  color: #fff;
  font-size: 12px;
  line-height: 1.35;
  box-shadow: 0 8px 24px rgba(10, 13, 14, 0.2);
`;function Mt(){let[e,t]=(0,w.useState)(0),[n,r]=(0,w.useState)(`admin-center`),[i,a]=(0,w.useState)(!1);return(0,A.jsxs)(u,{theme:Tt,children:[(0,A.jsx)(Et,{}),(0,A.jsxs)(Dt,{children:[(0,A.jsx)(f,{currentProduct:n,onProductChange:e=>{r(e),t(0),a(!1)}}),(0,A.jsxs)(Ot,{children:[(0,A.jsxs)(kt,{children:[(0,A.jsx)(d,{currentProduct:n,activeNavItem:e,setActiveNavItem:t,isSubnavExpanded:i,setIsSubnavExpanded:a}),n===`knowledge`&&i&&(0,A.jsx)(h,{}),n===`ai-agents`&&i&&(0,A.jsx)(_,{})]}),(0,A.jsx)(At,{children:(0,A.jsx)(wt,{})})]}),(0,A.jsx)(jt,{"data-prototype":`es-account-onboarding`,children:`ES Account Onboarding · 7 collections · not trial Launchpad`})]})]})}(0,te.createRoot)(document.getElementById(`root`)).render((0,A.jsxs)(w.StrictMode,{children:[(0,A.jsx)(Mt,{}),(0,A.jsx)(y,{})]}));