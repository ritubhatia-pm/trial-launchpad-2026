import{c as e,x as t}from"./PrototypeToolsGate-D5sd0Nqk.js";import{n,r,t as i}from"./joes-coffee-logo-DECpFvre.js";import{n as a,r as o,t as s}from"./forge-athletics-website-D1v817yb.js";var c=/swiftfinance/i,l=/forgeathletics/i;function u(e=``,t=``){let n=`${e} ${t}`.toLowerCase();return!n.trim()||c.test(n)||/finance|fintech|lending|loan|bank|insur|saas|software|b2b/i.test(n)&&!/shop|store|retail|coffee|cafe|fashion|wear|apparel|athletics|commerce/i.test(n)?!1:/retail|shop|store|wear|fashion|coffee|cafe|athletics|apparel|commerce|e-?commerce|boutique|merch|marketplace/i.test(n)}var d=`forgeathletics.com`;function f(e){return e.split(/\s+/).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(` `)}function p(e=``){let t=String(e).trim();if(!t)return`example.com`;try{let e=/^https?:\/\//i.test(t)?t:`https://${t}`;return new URL(e).hostname.replace(/^www\./i,``)}catch{return t.replace(/^https?:\/\//i,``).replace(/^www\./i,``).split(`/`)[0]||`example.com`}}function m(e){let t=e.split(`.`)[0]||`your business`;if(c.test(t)||c.test(e))return`Swift Finance`;let n=t.replace(/[-_]+/g,` `);if(/coffee/i.test(n)&&!/\s/.test(n)){let e=n.replace(/coffee/i,``);return e.toLowerCase().endsWith(`s`)?`${f(e.slice(0,-1))}'s Coffee`:`${f(e)} Coffee`}return f(n)}function h(e){let t=e.match(/^(.+?)(?:'s|’s)\b/);if(t)return t[1];let n=e.split(/\s+/)[0];return n&&n.length>1&&n.toLowerCase()!==`the`?n:`there`}var g=[{short:`Crawl`,activity:`Opening your website`,detail:`Web crawler is reading your public pages`,done:`Site opened`,phase:`crawl`,ms:9e3},{short:`Enrich`,activity:`Gathering company details`,detail:`Matching industry, location, and team size`,done:`Company details found`,phase:`enrich`,ms:7e3},{short:`Build`,activity:`Setting up knowledge, tickets, and your AI agent`,detail:`Drafting help articles, a first ticket view, and agent answers`,done:`Workspace pieces ready`,phase:`build`,ms:9e3},{short:`Profile`,activity:`Writing what we know about your business`,detail:`Preparing an editable profile for your Trial`,done:`Profile ready`,phase:`profile`,ms:5e3}],_=[`Shopping assistant`,`“Where is my order”`,`Returns, refunds, and exchanges`],v={accent:`#4F46E5`,accentSoft:`#EEF2FF`,accentMute:`rgba(79, 70, 229, 0.12)`,glow:`rgba(79, 70, 229, 0.14)`,glowAccent:`rgba(99, 102, 241, 0.12)`,latte:`#F5F3FF`,caramel:`#6366F1`,chrome:`#E8E6F8`,chromeBorder:`rgba(99, 102, 241, 0.22)`,useAssets:!0,logo:r,cover:o,logoScale:1,coverZoom:`center top`},y={accent:`#4a2f24`,accentSoft:`#f3ebe4`,accentMute:`rgba(74, 47, 36, 0.12)`,glow:`rgba(74, 47, 36, 0.14)`,glowAccent:`rgba(139, 90, 60, 0.12)`,latte:`#f7f1eb`,caramel:`#9a6b4a`,chrome:`#ebe4dc`,chromeBorder:`rgba(154, 107, 74, 0.22)`,useAssets:!0,logo:i,cover:n,logoScale:1.58,coverZoom:`50% 18%`},b={supportEmail:`support@swiftfinance.zendesk.com`,agentSub:`The more knowledge, the more it can answer.`,articles:[{id:`a1`,title:`How do I submit a draw request?`,body:`Submitting a draw request

Draw requests move a loan from construction progress to funding. You can submit one from the loan page in Swift Finance.

Steps
• Open the loan and select "New draw request".
• Add the amount for each budget line and attach invoices or lien waivers.
• Submit. Your lender is notified and an inspection is requested automatically.

Good to know
• You can save a draft and finish it later.
• You'll get an email at each step: inspection, review, and approval.`,published:!1},{id:`a2`,title:`How are site inspections scheduled?`,body:`Site inspections

Every draw request needs a site inspection before your lender can approve it.

How it works
• Swift Finance requests an inspection as soon as you submit a draw.
• The inspector contacts the site contact on the loan to pick a time.
• Most inspections happen within 2–3 business days.

After the visit
• The inspection report is uploaded to the draw.
• You can see the status any time under Inspections.`,published:!1},{id:`a3`,title:`How long does draw approval take?`,body:`Draw approval times

Once the inspection report is in, your lender reviews the draw.

Typical timing
• Lender review: within 1 business day of the inspection report
• Funds released: usually the same day the draw is approved

If a draw is taking longer
• Check the draw for requested documents.
• Contact support with the loan and draw number and we'll follow up with your lender.`,published:!1},{id:`a4`,title:`How do I add a borrower to a loan?`,body:`Adding a borrower

Lenders and loan admins can add borrowers and developers to a loan.

Steps
• Open the loan and go to People.
• Select "Add borrower" and enter their name and email.
• Choose what they can do: view only, submit draws, or manage documents.

The borrower gets an invite email and can sign in right away.`,published:!1},{id:`a5`,title:`What documents do I need for a draw?`,body:`Draw documents

Lenders usually ask for the same few documents with every draw.

Common documents
• Contractor invoices for the work completed
• Conditional lien waivers from your contractors
• Updated budget, if any line items changed

Your lender may ask for more. Any requested documents show on the draw.`,published:!1},{id:`a6`,title:`How do I contact Swift Finance support?`,body:`Contacting support

There are a few ways to reach the Swift Finance team.

Options
• Chat with us from any page in Swift Finance
• Email support@swiftfinance.io

Response times
• Chat: typically within a few minutes during business hours
• Email: within one business day`,published:!0}],ticket:{customer:`Dana Ruiz · Riverside Residences`,message:`Hi, we submitted Draw #6 for Riverside Residences on Monday and it still shows as pending inspection. Our framing contractor needs to be paid Friday. Can you tell me where it’s at?`,draft:`Hi Dana, thanks for reaching out. I checked Draw #6 for Riverside Residences. The site inspection is booked for Wednesday morning, and once the inspector uploads the report, your lender can approve the $1,200,000 draw. Most approvals are released within one business day of the report, so Friday is on track. I’ll update you as soon as the inspection is in.

Thanks,
Swift Finance Support`}},x={supportEmail:`support@forgeathletics.zendesk.com`,agentSub:`The more knowledge, the more it can answer.`,articles:[{id:`a1`,title:`Where is my order?`,body:`Tracking your order

Once your order ships, you'll get an email with a tracking link.

Steps
• Open your shipping confirmation email and select "Track order".
• Or go to Track Order on forgeathletics.com and enter your order number.
• Tracking can take up to 24 hours to update after your order ships.

Need help?
• If tracking hasn't moved in 3 days, contact us and we'll look into it.`,published:!1},{id:`a2`,title:`What are your shipping options?`,body:`Shipping and delivery

Forge Athletics ships across the US. Shipping is free on orders over $100.

Options
• Standard: 3–5 business days
• Express: 2 business days
• Overnight: next business day when ordered before 12:00 pm ET

You'll get a tracking link as soon as your order ships.`,published:!1},{id:`a3`,title:`How do I start a return or exchange?`,body:`Returns and exchanges

Didn't get the fit right? You can return or exchange unworn gear within 30 days of delivery.

How to start
• Go to Returns on forgeathletics.com and enter your order number.
• Choose a refund or an exchange for a different size or color.
• Print the prepaid label and drop off your package.

Refunds go back to your original payment method within 5–7 business days.`,published:!1},{id:`a4`,title:`How do I find my size?`,body:`Finding your size

Our Size Guide has measurements for every product, from the Forge Motion Tee to the Tempo Run Jacket.

Tips
• Measure your chest, waist, and hips, then match them to the chart.
• Between sizes? Size up for training layers, size down for compression.
• Every product page shows how it fits: slim, regular, or relaxed.

Not sure? Exchanges for a new size are free.`,published:!1},{id:`a5`,title:`How do I care for my Forge gear?`,body:`Caring for your gear

Our sweat-wicking, four-way stretch fabrics last longer with a little care.

Washing
• Machine wash cold with like colors.
• Skip fabric softener. It blocks the sweat-wicking finish.
• Hang dry or tumble dry low.

Following these steps keeps the fit and stretch session after session.`,published:!1},{id:`a6`,title:`How do I contact Forge Athletics support?`,body:`Contacting support

There are a few ways to reach the Forge Athletics team.

Options
• Chat with us on forgeathletics.com
• Email support@forgeathletics.com

Response times
• Chat: typically within a few minutes
• Email: within one business day`,published:!0}],ticket:{customer:`Jordan Lee`,message:`Hi, I ordered the Apex Training Short in medium (order #4821) and it’s a little tight. Can I swap it for a large before my race on Saturday?`,draft:`Hi Jordan, thanks for reaching out. Order #4821 is within our 30-day exchange window, so I’ve started an exchange for the Apex Training Short in large. You’ll get a prepaid return label by email, and I’ve upgraded the new pair to express shipping so it arrives before Saturday. Good luck at the race!

Thanks,
Forge Athletics Support`}};function S(e){let t=`Swift Finance`;return{host:e,brand:t,userName:`Christopher`,description:`Swift Finance provides construction loan management software for real estate developers and lenders. Its platform brings draw requests, inspections, and approvals into one place to speed up funding.`,industry:`Fintech / Construction Lending`,subIndustry:`B2B SaaS`,location:`United States`,employees:`51–200`,tags:[`swiftfinance.io`,`Fintech / Construction Lending`,`Real estate developers`,`Financial institutions`,`B2B SaaS`],supportEmail:`support@swiftfinance.io`,overviewTitle:`Welcome to ${t}`,overviewBody:`Swift Finance helps lenders and developers move draw requests, inspections, and compliance steps forward without spreadsheet chaos.`,articles:[{title:`How draw requests work`,sub:`Just drafted`},{title:`Lender dashboard overview`,sub:`Just drafted`},{title:`Onboarding developers & borrowers`,sub:`Just drafted`}],pages:[`https://swiftfinance.io`,`https://swiftfinance.io/draw-requests`,`https://swiftfinance.io/lenders`],setupBeats:g,ticketSubject:`Draw #6 still pending inspection`,ticketReply:`Thanks for reaching out. I can help with draw requests, inspections, and approvals.`,ticketFrom:`Sample · just now`,agentName:`${t} AI agent`,dockTitle:`Ask your AI agent questions`,agentSub:`Grounded in your knowledge`,agentGreeting:`Hi there. Questions about draw requests, inspections, or your loans at ${t}? I can help.`,launchpad:b,intents:[`Answer lending workflow questions`,`Guide users to the right policy`,`Escalate to a human`],sources:[e,`Help center`],suggestedQuestions:[`How do I submit a draw request?`,`What’s the status of my inspection?`,`How do I add a borrower?`],coverHint:`From your website`,logoInitial:`S`,isRetail:!1,brandTheme:v}}var C={accent:`#C2410C`,accentSoft:`#FFF1E8`,accentMute:`rgba(194, 65, 12, 0.12)`,glow:`rgba(194, 65, 12, 0.14)`,glowAccent:`rgba(234, 88, 12, 0.12)`,latte:`#FFF7F0`,caramel:`#EA580C`,chrome:`#F3E6DC`,chromeBorder:`rgba(234, 88, 12, 0.22)`,useAssets:!0,logo:a,cover:s,logoScale:1,coverZoom:`center top`};function w(e){let t=`Forge Athletics`;return{host:e,brand:t,userName:`Christopher`,description:`Forge Athletics sells performance apparel and gear for training, running, recovery, and everyday wear. It offers free shipping on orders over $100, so most support questions are about orders, sizing, and returns.`,industry:`Retail`,subIndustry:`Athletic apparel`,location:`United States`,employees:`51–200`,tags:[e,`Retail`,`Athletic apparel`,`Orders`,`Returns`],isRetail:!0,retailSkills:_,supportEmail:`support@${e}`,overviewTitle:`Welcome to ${t}`,overviewBody:`${t} makes performance gear for the ones who show up.`,articles:[{title:`Shipping & delivery`,sub:`Just drafted`},{title:`Returns & exchanges`,sub:`Just drafted`},{title:`Size guide`,sub:`Just drafted`}],setupBeats:g,ticketSubject:`Exchange for a larger size`,ticketReply:`Thanks for reaching out. I can help with orders, sizing, and returns.`,launchpad:x,ticketFrom:`Sample · just now`,agentName:`${t} AI agent`,dockTitle:`Ask your AI agent questions`,agentSub:`Grounded in your knowledge`,agentGreeting:`Hi there. Questions about orders, sizing, or returns at ${t}? I can help.`,intents:[`Answer product questions`,`Help with orders`,`Escalate to a human`],sources:[e,`Help center`],suggestedQuestions:[`Where is my order?`,`How do I start a return?`,`What size should I order?`],coverHint:`From your website`,logoInitial:`F`,brandTheme:C}}function T(e=`swiftfinance.io`){let t=p(e);if(c.test(t))return S(t);if(l.test(t))return w(t);let n=m(t),r=h(n),i=/coffee|cafe|roast|espresso/i.test(t+n),a=u(t,n),o=i?`Neighborhood coffee shops and cafes serving drinks, memberships, and everyday customer questions across local storefronts.`:a?`${n} is a retail business serving customers online and in-store — products, orders, and everyday support questions.`:`Customer support and answers for people who visit ${t}.`,s=a?`Retail`:i?`Food & Beverage`:`Business services`,d=i?`Coffee shops`:a?`Consumer retail`:`Customer support`;return{host:t,brand:n,userName:r,description:o,industry:s,subIndustry:d,location:i||a?`United States`:`—`,employees:i?`11–50`:a?`51–200`:`—`,tags:[t,s,...i?[`Cafe owners`,`Local customers`,d]:a?[`Shopping`,`Orders`,d]:[d]].filter(e=>e&&e!==`—`),isRetail:a,retailSkills:a?[`Shopping assistant`,`“Where is my order”`,`Returns, refunds, and exchanges`]:[],supportEmail:i?`support@joescoffee.zendesk.com`:`support@${t}`,overviewTitle:`Welcome to ${n}`,overviewBody:i?`${n} helps neighborhood shops serve great drinks with less wait.`:`${n} helps customers get answers fast.`,articles:i?[{title:`Membership & rewards`,sub:`Just drafted`},{title:`Store hours & locations`,sub:`Just drafted`},{title:`Gift cards & catering`,sub:`Just drafted`}]:[{title:`About ${n}`,sub:`Just drafted`},{title:`Getting started with support`,sub:`Just drafted`},{title:`Contact & hours`,sub:`Just drafted`}],pages:[`https://${t}`,`https://${t}/product`,`https://${t}/help`],setupBeats:g.map(e=>e.short===`Crawl`?{...e,activity:`Opening ${t}`,detail:`Web crawler is reading ${t}`}:e),ticketSubject:`Question from a customer`,ticketReply:`Thanks for reaching out. I can help with the questions customers ask most.`,ticketFrom:`Sample · just now`,agentName:`${n} AI agent`,dockTitle:`Ask your AI agent questions`,agentSub:`Grounded in your knowledge`,agentGreeting:`Hi there. Got a question about ${n}? I'm here to help.`,intents:a?[`Answer product questions`,`Help with orders`,`Escalate to a human`]:[`Answer common questions`,`Point people to the right help`,`Escalate to a human`],sources:[t,`Help center`],suggestedQuestions:[`What can you help with?`,`How do I reach you?`],coverHint:`From your website`,logoInitial:n.trim().charAt(0).toUpperCase()||`Z`,brandTheme:i?y:null}}function E(e=``){let t=String(e).trim(),n=t.match(/^([A-Z][A-Za-z0-9&'’.-]*(?:\s+[A-Z][A-Za-z0-9&'’.-]*){0,3})\s+(?:is|are|helps|provides|sells|offers)\b/)?.[1]?.trim()||`BrightBloom`,r=/clayfolk|pottery|planter/i.test(t),i=r?`Interior`:/plant|garden|florist|succulent/i.test(t)?`Retail · Plants & garden`:/coffee|cafe/i.test(t)?`Food & Beverage`:`Business services`,a=t.match(/\bin\s+([A-Z][A-Za-z.\s]+?)(?:,|\.|$)/)?.[1]?.trim(),o=r?[`Interior`,`Planters & home goods`,`Handmade pottery`]:[i,a||null,/online|store|shop/i.test(t)?`Online & in-store`:null,/return|refund|exchange/i.test(t)?`Returns`:null,/delivery/i.test(t)?`Local delivery`:null].filter(Boolean);return{brand:n,host:``,industry:i,subIndustry:a||``,description:t||`BrightBloom is a small plant shop based in Portland, Oregon. We sell indoor plants, pots, and care kits online and in our store.`,tags:o,supportEmail:``,overviewTitle:`Welcome to ${n}`,overviewBody:`We’ll personalize your trial from what you told us about ${n}.`,articles:[{title:`Store hours & location`,sub:`Just drafted`},{title:`Returns & exchanges`,sub:`Just drafted`},{title:`Delivery options`,sub:`Just drafted`}],setupBeats:g,ticketSubject:`Question about my order`,ticketReply:`Thanks for reaching out. I can help with products, orders, and returns.`,ticketFrom:`Sample · just now`,agentName:`${n} AI agent`,dockTitle:`Ask your AI agent questions`,agentSub:`Grounded in your description`,agentGreeting:`Hi there. Questions about ${n}? I can help.`,intents:[`Answer common questions`,`Help with orders`,`Escalate to a human`],sources:[`Business description`],suggestedQuestions:[`What are your hours?`,`Do you deliver?`,`How do returns work?`],coverHint:`From your description`,logoInitial:n.trim().charAt(0).toUpperCase()||`B`,brandTheme:null,fromDescription:!0,isRetail:/plant|shop|store|retail/i.test(t)}}var D={canvas:t=>e({theme:t,variable:`background.subtle`}),surface:t=>e({theme:t,variable:`background.default`}),recessed:t=>e({theme:t,variable:`background.recessed`}),titleFg:t=>e({theme:t,variable:`foreground.default`}),bodyFg:t=>e({theme:t,variable:`foreground.subtle`}),labelFg:t=>e({theme:t,variable:`foreground.subtle`}),mutedFg:t=>e({theme:t,hue:`grey`,light:{shade:500},dark:{shade:500}}),emphasis:t=>e({theme:t,variable:`background.emphasis`}),onEmphasis:t=>e({theme:t,variable:`foreground.onEmphasis`}),link:t=>e({theme:t,variable:`foreground.primary`}),border:t=>e({theme:t,variable:`border.default`}),borderSubtle:t=>e({theme:t,hue:`grey`,light:{shade:300},dark:{shade:700}}),logoFg:t=>e({theme:t,hue:`chromeHue`,light:{shade:800},dark:{shade:500}}),success:t=>e({theme:t,variable:`foreground.success`}),successSoft:t=>e({theme:t,variable:`background.success`}),successBorder:t=>e({theme:t,variable:`border.success`}),successEmphasis:t=>e({theme:t,variable:`border.successEmphasis`}),setup:t=>e({theme:t,hue:`purple`,light:{shade:600},dark:{shade:400}}),setupSoft:t=>e({theme:t,hue:`purple`,light:{shade:100},dark:{shade:1100}}),setupBorder:t=>e({theme:t,hue:`purple`,light:{shade:600},dark:{shade:400},transparency:t.opacity[400]}),setupMuted:t=>e({theme:t,hue:`purple`,light:{shade:700},dark:{shade:300}}),agentBg:t=>e({theme:t,variable:`background.emphasis`}),chatBg:t=>e({theme:t,variable:`background.recessed`}),skillPlaceholder:t=>e({theme:t,hue:`grey`,light:{shade:200},dark:{shade:800}}),matcha:()=>`#D1F470`,retailAccent:()=>`#6DAB2C`};function O(e,t){return D[t](e)}var k={h1:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: ${({theme:e})=>e.fontSizes.xxxl};
    line-height: ${({theme:e})=>e.lineHeights.xxxl};
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    font-style: normal;
    letter-spacing: 0.396px;
  `,xxl:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: ${({theme:e})=>e.fontSizes.xl};
    line-height: ${({theme:e})=>e.lineHeights.xl};
    font-style: normal;
  `,xl:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: 22px;
    line-height: 28px;
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    font-style: normal;
    letter-spacing: 0.352px;
  `,display:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: ${({theme:e})=>e.fontSizes.xxl};
    line-height: ${({theme:e})=>e.lineHeights.xxl};
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    font-style: normal;
    letter-spacing: 0.354px;
  `,lg:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: ${({theme:e})=>e.fontSizes.lg};
    line-height: ${({theme:e})=>e.lineHeights.lg};
    font-weight: ${({theme:e})=>e.fontWeights.semibold};
    font-style: normal;
    letter-spacing: -0.45px;
  `,md:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: ${({theme:e})=>e.fontSizes.md};
    line-height: ${({theme:e})=>e.lineHeights.md};
    font-weight: ${({theme:e})=>e.fontWeights.regular};
    font-style: normal;
    letter-spacing: -0.154px;
    font-feature-settings: 'liga' off, 'clig' off;
  `,sm:t`
    font-family: ${({theme:e})=>e.fonts.system};
    font-size: ${({theme:e})=>e.fontSizes.sm};
    line-height: ${({theme:e})=>e.lineHeights.sm};
    font-style: normal;
  `};export{E as a,_ as i,k as n,T as o,d as r,O as t};