/* NexGen Strategy · shared data, header, footer and interactions */
const EMAIL = 'Agent@nexgentechstrategy.com';

const I = {
  agent:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6"/></svg>',
  erp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/></svg>',
  genai:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/></svg>',
  model:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><path d="M5 16l4-5 4 3 6-8"/><path d="M15 6h4v4"/></svg>',
  esg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19l8-8"/></svg>',
  web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M8 9l-2 2 2 2M16 9l2 2-2 2"/></svg>',
  people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c3 0 5 2 5 5"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".5"/></svg>',
  bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>',
  team:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3"/><path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M4 10h2M18 10h2"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  left:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  chev:'<svg class="chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 4l4 4 4-4"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  li:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.7 4.8 6.1V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>'
};

const SERVICES = [
 {id:'agentic-ai', icon:'agent', group:'AI and automation', name:'Agentic AI automation',
  short:'AI agents that take over repeat work in finance, procurement and operations, with a human approving every decision that matters.',
  hero:'Agents that do the work, not just describe it.',
  lead:'We design, build and run AI agents inside your existing systems: invoice matching, contract review, report packs, policy checks. Your people approve; the agent does the legwork.',
  problem:'Most finance and procurement teams spend the majority of their week moving data between systems, chasing approvals and rebuilding the same reports. That is exactly the work an agent can carry, with a full audit trail.',
  deliver:[['Use-case shortlist','Ranked by hours saved, risk and data readiness'],['Working agents','Built on your ERP, email and document stores'],['Control layer','Approval steps, logs and exception queues'],['Run and improve','Monthly tuning, new skills, usage reporting']],
  steps:[['Discover','Two-week sprint to map processes and pick the first three agents'],['Build','Agents built against your real data in a test environment'],['Prove','Parallel run against the manual process, measured weekly'],['Scale','Roll out, hand over controls and add the next agents']],
  facts:[['First agent live','6 to 8 weeks'],['Engagement','Fixed-scope pilot, then monthly'],['Works with','SAP, Oracle, Microsoft 365']],
  faq:[['Does our data leave the Kingdom?','We design for in-Kingdom hosting where required and align with PDPL obligations from the start.'],['Do we need a data lake first?','No. We start with the systems you already run and fix data only where the agent needs it.'],['Who owns the agents?','You do. Code, prompts and configuration are handed over with documentation.']]},
 {id:'erp-optimisation', icon:'erp', group:'AI and automation', name:'ERP optimisation',
  short:'Get full value from the SAP or Oracle you already paid for. Subject matter experts switch on unused modules and fix broken processes.',
  hero:'Use the ERP you already paid for.',
  lead:'Most enterprises use a fraction of their ERP. Our functional experts, each with 20 to 30 years in their domain, close that gap without a new implementation.',
  problem:'Spreadsheets grow around the ERP because a module was never configured, a workflow was never finished or nobody was trained. Every workaround adds cost, delay and audit risk.',
  deliver:[['Utilisation review','Module by module, against how your teams actually work'],['Quick-win fixes','Configuration, workflows and reports switched on'],['Process redesign','Order to cash, procure to pay, record to report'],['Training','Role-based sessions and short user guides']],
  steps:[['Assess','Review configuration, usage logs and key user interviews'],['Prioritise','A ranked backlog with effort and value for each fix'],['Fix','Experts configure, test and release in short cycles'],['Embed','Train users and retire the spreadsheets'] ],
  facts:[['Review','3 to 4 weeks'],['Engagement','Assessment, then fix sprints'],['Platforms','SAP S/4HANA, Oracle Fusion and EPM']],
  faq:[['Is this a reimplementation?','No. We work inside your current system and licences.'],['Can you work with our SI partner?','Yes. We often act as the client-side expert alongside an existing implementer.'],['What about Arabic interfaces?','We support bilingual configuration and training.']]},
 {id:'generative-ai', icon:'genai', group:'AI and automation', name:'Generative AI solutions',
  short:'Secure assistants that answer from your own policies, contracts and reports, with sources shown for every answer.',
  hero:'Answers from your documents, with the source attached.',
  lead:'We build private generative AI assistants on your policies, contracts, manuals and reports, so staff get a sourced answer in seconds instead of searching shared drives.',
  problem:'Knowledge sits in thousands of documents nobody can search well. New staff ask the same questions; experts lose hours answering them.',
  deliver:[['Knowledge assistant','Chat over your documents, with citations'],['Drafting tools','First drafts of memos, replies and reports'],['Guardrails','Access control by role, logging and review'],['Adoption plan','Champions, prompts library and usage tracking']],
  steps:[['Scope','Pick the document sets and user groups'],['Prepare','Clean, tag and secure the content'],['Build','Assistant deployed to a pilot group'],['Expand','Add content and users based on measured use']],
  facts:[['Pilot','4 to 6 weeks'],['Deployment','Your cloud tenant or on-premise'],['Languages','Arabic and English']],
  faq:[['Will it make things up?','Answers are grounded in your documents and show the source; if nothing is found, it says so.'],['Which models do you use?','We select per use case and data rules, including models hostable in the Kingdom.'],['Can it connect to Teams?','Yes, assistants can sit inside Microsoft Teams or your intranet.']]},
 {id:'financial-modelling', icon:'model', group:'Finance and strategy', name:'Financial modelling and FP&A',
  short:'Investment models, budgets and rolling forecasts built with automation, so planning takes days instead of weeks.',
  hero:'Plans that update themselves.',
  lead:'Investment-grade financial models, budgets and rolling forecasts, built by finance experts and automated so the numbers refresh from source.',
  problem:'Budget cycles drag for weeks, forecasts are stale on arrival and every scenario means rebuilding a spreadsheet by hand.',
  deliver:[['Financial models','Project, feasibility and valuation models'],['Budget platform','Driver-based budget with automated consolidation'],['Rolling forecast','Monthly refresh from ERP actuals'],['Scenario tools','What-if views for leadership in minutes']],
  steps:[['Understand','Business drivers, entities and reporting needs'],['Design','Model architecture and assumptions book'],['Build','Model, checks and automation links'],['Handover','Training, documentation and support']],
  facts:[['Model build','2 to 6 weeks'],['Tools','Excel, Oracle EPM, Power BI'],['Standards','IFRS-aligned outputs']],
  faq:[['Can you work with our existing model?','Yes. We can audit, repair and extend rather than rebuild.'],['Do you support bank and investor submissions?','Yes, including lender-ready model documentation.'],['Will our team be able to run it?','Every model is handed over with a user guide and training.']]},
 {id:'esg', icon:'esg', group:'Finance and strategy', name:'ESG rating support',
  short:'Experts who know how rating agencies score ESG build your data ecosystem, prepare the report with your team and defend it.',
  hero:'An ESG score you can defend.',
  lead:'Our experts know how the agencies score. We build your ESG data ecosystem with technology, prepare and publish the report with your team, and support you through the agency review.',
  problem:'ESG data is scattered across departments, collected by email and checked by nobody until the rating agency asks. Scores suffer from gaps, not performance.',
  deliver:[['Gap assessment','Against the frameworks your agencies use'],['Data platform','Automated collection with owners and evidence'],['ESG report','Drafted and published with your team'],['Agency support','Responses and defence during review']],
  steps:[['Benchmark','Current score drivers and peer comparison'],['Build','Data owners, workflows and evidence store'],['Report','Draft, review and publish'],['Defend','Prepare responses and support agency engagement']],
  facts:[['First report cycle','12 to 16 weeks'],['Frameworks','GRI, ISSB, agency questionnaires'],['Output','Report plus live data platform']],
  faq:[['Which agencies do you support?','We prepare for the major global ESG rating questionnaires and local disclosure expectations.'],['Do we need a sustainability team?','No. We work with your existing finance, HR and operations owners.'],['Is the platform ours to keep?','Yes, it stays with you for every future cycle.']]},
 {id:'web-app', icon:'web', group:'Technology delivery', name:'Website and app development',
  short:'Corporate websites, portals and mobile apps, designed and built end to end, in Arabic and English.',
  hero:'Digital products, built and shipped.',
  lead:'Corporate websites, customer portals, internal tools and mobile apps, designed and engineered by one team, bilingual from day one.',
  problem:'Projects stall between agencies, freelancers and IT. Nobody owns the whole journey from design to launch to support.',
  deliver:[['Product design','User journeys, wireframes and visual design'],['Engineering','Web, iOS and Android builds'],['Integrations','ERP, payments, CRM and identity'],['Support','Hosting, monitoring and monthly releases']],
  steps:[['Define','Goals, users and scope agreed in one workshop'],['Design','Clickable prototype reviewed with your team'],['Build','Two-week sprints with a live preview'],['Launch','Go-live, training and ongoing support']],
  facts:[['Website','4 to 8 weeks'],['App MVP','10 to 14 weeks'],['Languages','Arabic RTL and English']],
  faq:[['Do you handle hosting?','Yes, or we deploy to your own cloud.'],['Can you take over an existing app?','Yes, after a short code and security review.'],['Who owns the code?','You do, with full repository access.']]},
 {id:'talent', icon:'people', group:'Technology delivery', name:'Staff augmentation and tech recruitment',
  short:'Vetted engineers and specialists added to your team, or a complete offshore office built, staffed and managed for you.',
  hero:'The right specialists, inside your team.',
  lead:'Add vetted engineers, data and finance-systems specialists to your team, or let us build, hire and manage a dedicated offshore office that delivers your goals.',
  problem:'Hiring specialist technology talent takes months, and the wrong hire costs more than the vacancy. Projects wait while recruitment runs.',
  deliver:[['Staff augmentation','Specialists on monthly contracts'],['Recruitment','Search and selection for permanent technology roles'],['Offshore office','Set up, hiring and day-to-day management'],['Performance reporting','Monthly delivery and quality review']],
  steps:[['Brief','Roles, skills and working model agreed'],['Shortlist','Screened and technically tested candidates'],['Onboard','Access, tools and ways of working set up'],['Manage','Ongoing performance and replacement guarantee']],
  facts:[['Shortlist','From 10 working days'],['Models','Monthly, project or permanent'],['Roles','Engineering, data, ERP, finance systems']],
  faq:[['How are candidates tested?','Technical tests and interviews led by our domain experts.'],['What if someone is not a fit?','We replace them within an agreed period.'],['Can the team work Saudi hours?','Yes, schedules are aligned to your working week.']]}
];

const GROUPS = ['AI and automation','Finance and strategy','Technology delivery'];

const INDUSTRIES = [
 ['Mining and metals','Asset-heavy finance, procurement and ESG reporting.','Capital projects'],
 ['Petrochemicals','Feasibility, margin planning and plant-level cost control.','Feasibility'],
 ['Manufacturing','Costing, inventory and production planning on the ERP.','Cost control'],
 ['Construction and real estate','Project cost tracking, contracts and cash flow.','Contracts'],
 ['Family groups and holdings','Multi-entity consolidation and governance.','Consolidation'],
 ['Retail and distribution','Demand forecasting, pricing and supplier terms.','Forecasting'],
 ['Logistics','Fleet, warehouse and route data turned into decisions.','Operations'],
 ['Energy and utilities','Regulatory reporting and capital planning.','Reporting'],
 ['Financial services','Automated reporting, controls and compliance checks.','Controls'],
 ['Government entities','Programme offices, budgets and performance dashboards.','PMO']
];

const logoSVG = (dark) => `<svg viewBox="0 0 240 48" role="img" aria-label="NexGen Strategy">
 <path d="M9 39V9h7l16 20V9h7v30h-7L16 19v20H9z" fill="${dark?'#FFFFFF':'#0B1F3A'}"/>
 <polygon points="32,9 39,9 39,16" fill="#C8A464"/>
 <text x="50" y="27" font-family="Lexend,Arial,sans-serif" font-weight="600" font-size="24" letter-spacing="-0.6" fill="${dark?'#FFFFFF':'#0B1F3A'}">NexGen</text>
 <text x="51" y="41" font-family="Lexend,Arial,sans-serif" font-weight="500" font-size="9.5" letter-spacing="2.1" fill="#C8A464">STRATEGY</text></svg>`;

const svcUrl = s => `service.html?id=${s.id}`;

function header(){
  const groups = GROUPS.map(g=>`<div><h6>${g}</h6>${SERVICES.filter(s=>s.group===g).map(s=>`<a href="${svcUrl(s)}"><span class="mi">${I[s.icon]}</span><div><b>${s.name}</b><span>${s.short.split('.')[0]}.</span></div></a>`).join('')}</div>`).join('');
  const inds = INDUSTRIES.map(i=>`<a href="index.html#industries"><div><b>${i[0]}</b></div></a>`).join('');
  return `
  <div class="topbar"><div class="wrap">
    <div class="left"><a href="mailto:${EMAIL}">${I.mail}<span>${EMAIL}</span></a><a href="index.html#contact">${I.pin}<span>Serving clients across Saudi Arabia</span></a></div>
    <div class="right"><a href="#" aria-label="LinkedIn">${I.li}<span>LinkedIn</span></a><a href="#" aria-label="WhatsApp">${I.wa}<span>WhatsApp</span></a><a href="#" lang="ar" dir="rtl">العربية</a></div>
  </div></div>
  <header class="nav"><div class="wrap">
    <a class="logo" href="index.html">${logoSVG(false)}</a>
    <ul class="menu" id="menu">
      <li><button aria-expanded="false">Services ${I.chev}</button>
        <div class="mega"><div class="mega-grid">${groups}</div>
        <div class="mega-foot"><span>Not sure where to start? We will scope it with you in 30 minutes.</span><a class="btn btn-primary btn-sm" href="#" data-quote>Book a call ${I.arrow}</a></div></div></li>
      <li><button aria-expanded="false">Industries ${I.chev}</button><div class="mega small"><div class="mega-grid">${inds}</div></div></li>
      <li><a href="index.html#engagements">Engagements</a></li>
      <li><a href="index.html#about">About</a></li>
      <li><a href="index.html#why">Why NexGen</a></li>
    </ul>
    <div class="nav-cta">
      <button class="icon-btn" id="openSearch" aria-label="Search">${I.search}</button>
      <a class="btn btn-primary btn-sm" href="#" data-quote>Book a call ${I.arrow}</a>
      <button class="icon-btn burger" id="burger" aria-label="Menu">${I.menu}</button>
    </div>
  </div></header>`;
}

function footer(){
  return `<footer id="contact"><div class="wrap">
   <div class="f-grid">
    <div>${logoSVG(true).replace('<svg','<svg style="height:42px;width:auto"')}
      <p class="about">A team of senior experts who design strategy and build the technology that delivers it. Strategy that ships.</p>
      <div class="social"><a href="#" aria-label="LinkedIn">${I.li}</a><a href="#" aria-label="WhatsApp">${I.wa}</a><a href="mailto:${EMAIL}" aria-label="Email">${I.mail}</a></div></div>
    <div><h6>Services</h6><ul>${SERVICES.map(s=>`<li><a href="${svcUrl(s)}">${s.name}</a></li>`).join('')}</ul></div>
    <div><h6>Company</h6><ul><li><a href="index.html#about">About</a></li><li><a href="index.html#why">Why NexGen</a></li><li><a href="index.html#industries">Industries</a></li><li><a href="index.html#engagements">Engagements</a></li></ul></div>
    <div><h6>Contact</h6><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li>Saudi Arabia</li><li><a href="#" data-quote>Request a proposal</a></li></ul></div>
   </div>
   <div class="f-bottom"><span>© ${new Date().getFullYear()} NexGen Strategy (Private) Limited. All rights reserved.</span><span><a href="#">Privacy</a> · <a href="#">Terms</a></span></div>
  </div></footer>
  <div class="modal" id="quote" role="dialog" aria-modal="true" aria-labelledby="qTitle"><div class="scrim" data-close></div>
   <div class="sheet"><button class="icon-btn close" data-close aria-label="Close">${I.close}</button>
    <form id="qForm"><h3 id="qTitle">Request a proposal</h3><p class="sub">Tell us what you need. A senior expert replies within one working day.</p>
     <div class="form-grid">
      <div class="field"><label for="qn">Full name</label><input id="qn" name="name" required autocomplete="name"></div>
      <div class="field"><label for="qc">Company</label><input id="qc" name="company" required autocomplete="organization"></div>
      <div class="field"><label for="qe">Work email</label><input id="qe" name="email" type="email" required autocomplete="email"></div>
      <div class="field"><label for="qp">Phone</label><input id="qp" name="phone" type="tel" autocomplete="tel" placeholder="+966"></div>
      <div class="field full"><label>Services of interest</label><div class="chips">${SERVICES.map(s=>`<label><input type="checkbox" name="svc" value="${s.name}"${''}><span>${s.name}</span></label>`).join('')}</div></div>
      <div class="field full"><label for="qm">What would you like to achieve?</label><textarea id="qm" name="msg" rows="4"></textarea></div>
     </div>
     <button class="btn btn-primary" type="submit">Send request ${I.arrow}</button></form>
    <div class="form-done" id="qDone"><div class="tick">${I.shield}</div><h3>Thank you</h3><p class="sub">Your email app has opened with the request. Send it and we will reply within one working day.</p></div>
   </div></div>
  <div class="search" id="search"><button class="icon-btn close" id="closeSearch" aria-label="Close search">${I.close}</button>
   <div class="inner"><input id="sInput" placeholder="Search services and industries" aria-label="Search"><div class="results" id="sRes"></div></div></div>`;
}

function initShell(){
  document.getElementById('hdr').innerHTML = header();
  document.getElementById('ftr').innerHTML = footer();
  // menus
  const items=[...document.querySelectorAll('.menu > li')];
  items.forEach(li=>{
    const b=li.querySelector(':scope > button'); if(!b) return;
    b.addEventListener('click',e=>{e.stopPropagation();const o=li.classList.contains('open');items.forEach(x=>{x.classList.remove('open');x.querySelector('button')?.setAttribute('aria-expanded','false')});if(!o){li.classList.add('open');b.setAttribute('aria-expanded','true')}});
    if(matchMedia('(hover:hover) and (min-width:901px)').matches){
      let t; li.addEventListener('mouseenter',()=>{clearTimeout(t);items.forEach(x=>x.classList.remove('open'));li.classList.add('open')});
      li.addEventListener('mouseleave',()=>{t=setTimeout(()=>li.classList.remove('open'),180)});
    }
  });
  document.addEventListener('click',e=>{if(!e.target.closest('.menu'))items.forEach(x=>x.classList.remove('open'))});
  document.getElementById('burger').onclick=()=>document.getElementById('menu').classList.toggle('show');
  // quote modal
  const m=document.getElementById('quote');
  document.addEventListener('click',e=>{const q=e.target.closest('[data-quote]');if(q){e.preventDefault();const pre=q.dataset.quote;m.querySelectorAll('input[name=svc]').forEach(c=>c.checked=(c.value===pre));m.classList.add('open');document.getElementById('qForm').style.display='';document.getElementById('qDone').style.display='none';setTimeout(()=>document.getElementById('qn').focus(),50)}
    if(e.target.closest('[data-close]'))m.classList.remove('open')});
  document.getElementById('qForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);
    const body=`Name: ${f.get('name')}\nCompany: ${f.get('company')}\nEmail: ${f.get('email')}\nPhone: ${f.get('phone')}\nServices: ${f.getAll('svc').join(', ')}\n\n${f.get('msg')}`;
    location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Proposal request: '+f.get('company'))}&body=${encodeURIComponent(body)}`;
    e.target.style.display='none';document.getElementById('qDone').style.display='block'});
  // search
  const s=document.getElementById('search'),si=document.getElementById('sInput'),sr=document.getElementById('sRes');
  const idx=[...SERVICES.map(x=>({t:x.name,d:'Service',u:svcUrl(x),k:(x.name+' '+x.short).toLowerCase()})),...INDUSTRIES.map(x=>({t:x[0],d:'Industry',u:'index.html#industries',k:(x[0]+' '+x[1]).toLowerCase()}))];
  const render=q=>{const r=idx.filter(x=>!q||x.k.includes(q.toLowerCase()));sr.innerHTML=r.length?r.map(x=>`<a href="${x.u}"><span>${x.t}</span><small>${x.d}</small></a>`).join(''):'<p style="color:#5B6575">No matches. Try "ERP", "forecast" or "mining".</p>'};
  document.getElementById('openSearch').onclick=()=>{s.classList.add('open');render('');si.value='';si.focus()};
  document.getElementById('closeSearch').onclick=()=>s.classList.remove('open');
  si.oninput=()=>render(si.value);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){s.classList.remove('open');m.classList.remove('open');items.forEach(x=>x.classList.remove('open'))}});
}

function initReveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(el.dataset.d||0)+'ms';io.observe(el)});
}
