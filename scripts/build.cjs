const campaignCards = require('./campaign-cards.cjs');
const catalog = require('./catalog.cjs');
const policies = require('./policies.cjs');

const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const arrow = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" style="display:inline-block;vertical-align:middle;color:inherit;width:16px" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4"><path d="M3 13 13 3M4 3h9v9"/></svg>';
const practices = require('./practices.cjs');
const practiceArt = require('./practice-art.cjs');
const b2b = [
 {slug:'b2b-lead-generation',name:'B2B Lead Generation',short:'The right people. A better starting point.',description:'Connect your sales team with relevant decision-makers through a campaign built around your ideal customer.',intro:'Better conversations start with a better audience.',body:'A useful lead is more than a name in a spreadsheet. Start with the companies, roles, and business priorities that matter to you. Then build a clear route from first contact to a meaningful sales conversation.',items:['Ideal customer profile and audience planning','Contact discovery and agreed qualification criteria','Campaign delivery and a clear handover'],features:[['Audience first','Define account fit, job functions, geography, and exclusions before outreach begins.'],['A relevant approach','Give each audience a clear reason to engage, supported by the right content and channel.'],['A useful handover','Agree the lead fields, qualification rules, and reporting format with your sales team.']],tags:['Audience discovery','Qualification','Sales alignment'],icon:'people',art:'pipeline'},
 {slug:'demand-generation',name:'Demand Generation',short:'Build interest before the buying moment.',description:'Bring content, channels, and a consistent message together to help the right buyers discover your business.',intro:'Be useful before you ask for a conversation.',body:'Demand grows when the right people understand the problem you solve. Connect your brand story with useful content and coordinated campaigns that help an audience move from awareness to consideration.',items:['Audience insight and campaign positioning','Content and channel planning across the buyer journey','Engagement reporting and ongoing improvement'],features:[['Create awareness','Turn a business challenge into an idea your target audience can recognise.'],['Develop interest','Build a content journey with a useful next step at every touchpoint.'],['Learn and refine','Review channel engagement and improve the message as the campaign develops.']],tags:['Awareness','Content strategy','Nurture'],icon:'spark',art:'growth'},
 {slug:'account-based-marketing',name:'Account Based Marketing',short:'A focused approach to your priority accounts.',description:'Build connected campaigns around selected companies, their buying groups, and the challenges they need to solve.',intro:'A smaller audience. A more thoughtful conversation.',body:'Some opportunities deserve a plan of their own. Align marketing and sales around a shared account list, map the people involved, and create a message that speaks to each account’s business context.',items:['Target account selection and research','Buying-group mapping and tailored messaging','Coordinated account engagement and reporting'],features:[['Choose the accounts','Start with a shared view of fit, opportunity, and account priorities.'],['Know the people','Understand the functions and stakeholders involved in the decision.'],['Make it relevant','Connect the content, channel, and message around the account’s needs.']],tags:['Target accounts','Buying groups','Personalisation'],icon:'target',art:'target'},
 {slug:'content-syndication',name:'Content Syndication',short:'Give your best content a wider audience.',description:'Put valuable resources in front of relevant business audiences and create a clear path from interest to engagement.',intro:'Good content deserves the right readers.',body:'An asset only works when the right people see it. Shape the audience, prepare a relevant resource, and coordinate distribution with a clear registration experience and agreed delivery criteria.',items:['Asset and audience alignment','Content distribution and landing-page coordination','Registration review and campaign reporting'],features:[['Select the resource','Choose a guide, report, webinar, or other asset that answers a real audience need.'],['Reach the audience','Plan distribution around the industries, roles, and accounts you want to engage.'],['Connect the next step','Make the registration and follow-up experience consistent with the content.']],tags:['Content distribution','Audience targeting','Resource campaigns'],icon:'layers',art:'content'},
];

const offerings = [
  ...b2b.map(s => ({...s, group:'B2B Services', summary:s.description})),
  ...catalog.map(([name,slug,group,summary,scope,inputs,delivery])=>({name,slug,group,summary,scope,inputs,delivery}))
];
const children = practice => offerings.filter(s=>s.group===practice.name);
const practiceBySlug = slug => practices.find(s=>s.slug===slug);
function briefLink(name, label) {
  return `<a class="btn primary" href="contact.html?service=${encodeURIComponent(name)}#brief-form">${label}</a>`;
}

const icons={
  compass:'<circle cx="12" cy="12" r="10"/><path d="m17 7-3 7-7 3 3-7Z"/><circle cx="12" cy="12" r=".6"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M6 11l3-3 2 2 2-2"/>',
  people:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 21v-3a6 6 0 0 1 12 0v3m2-7a5 5 0 0 1 6 5v2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',spark:'<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z"/>',layers:'<path d="m12 2 10 6-10 6L2 8Zm-10 11 10 6 10-6M2 18l10 6 10-6"/>',code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',pen:'<path d="m3 21 5-1L21 7l-4-4L4 16Zm11-15 4 4M4 16l4 4"/>'};
function icon(name){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.spark}</svg>`}
function graphic(type){
 let body=practiceArt[type] || '';
 if(type==='pipeline')body=`<g transform="translate(40 32)"><path d="m0 160 180-96 180 96-180 96Z" fill="var(--canvas)" stroke="var(--border)"/><path d="m0 160 180-96 180 96M180 64v192M90 112l180 96M90 208l180-96" stroke="var(--border)" stroke-dasharray="3 5"/><g stroke="var(--muted)"><path d="m80 146 30-16 30 16v35l-30 16-30-16Z" fill="var(--surface)"/><path d="m110 162 30-16m-30 16-30-16m30 16v35"/><path d="m160 98 30-16 30 16v88l-30 16-30-16Z" fill="var(--surface)"/><path d="m190 114 30-16m-30 16-30-16m30 16v88"/></g><path d="m240 38 30-16 30 16v143l-30 16-30-16Z" fill="var(--brand-soft)" stroke="var(--brand)"/><path d="m270 54 30-16m-30 16-30-16m30 16v143" stroke="var(--brand)"/><path data-trace pathLength="1" d="M41 154c45-65 96-9 138-76S251 8 319 0" fill="none" stroke="var(--brand)" stroke-width="1.5"/><circle cx="319" cy="0" r="3" fill="var(--brand)"/></g><text x="54" y="301" font-size="8" fill="var(--muted)" font-family="monospace">AUDIENCE / INTEREST / CONVERSATION</text>`;
 if(type==='target')body=`<g transform="translate(220 160) scale(1 .6)"><circle r="132" fill="none" stroke="var(--border)"/><circle r="100" fill="none" stroke="var(--border)"/><circle r="66" fill="var(--brand-soft)" stroke="var(--brand)"/><circle r="25" fill="var(--surface)" stroke="var(--brand)"/><path d="M-165 0h330M0-165v330" stroke="var(--border)" stroke-dasharray="3 7"/></g><g fill="var(--surface)" stroke="var(--muted)"><rect x="86" y="92" width="42" height="48" rx="7"/><rect x="292" y="170" width="42" height="48" rx="7"/><rect x="210" y="58" width="42" height="48" rx="7"/></g><g fill="none" stroke="var(--brand)" stroke-width="1.5"><circle cx="107" cy="109" r="6"/><path d="M96 129c0-13 22-13 22 0"/><circle cx="231" cy="75" r="6"/><path d="M220 95c0-13 22-13 22 0"/><circle cx="313" cy="187" r="6"/><path d="M302 207c0-13 22-13 22 0"/></g><circle cx="220" cy="160" r="6" fill="var(--brand)"/><text x="136" y="282" font-size="9" fill="var(--muted)" font-family="monospace">ONE ACCOUNT. CONNECTED PEOPLE.</text>`;
 if(type==='content')body=`<g transform="translate(220 150) rotate(-12)"><rect x="-100" y="-95" width="180" height="220" rx="10" fill="var(--canvas)" stroke="var(--border)" transform="rotate(-9)"/><rect x="-90" y="-100" width="180" height="220" rx="10" fill="var(--surface)" stroke="var(--muted)"/><rect x="-70" y="-78" width="140" height="66" rx="4" fill="var(--brand-soft)" stroke="var(--border)"/><path d="m-50-32 28-25 23 17 28-26 24 34" stroke="var(--brand)" fill="none" stroke-width="1.5"/><path d="M-68 10H56M-68 26H68M-68 42H34M-68 72H4M-68 86H50" stroke="var(--border)" stroke-width="4"/><rect x="32" y="70" width="38" height="20" rx="5" fill="var(--brand)"/></g><path d="M326 84c40 8 47 64 15 96M108 208c-40-8-47-64-15-96" stroke="var(--muted)" fill="none" stroke-dasharray="4 6"/><circle cx="341" cy="180" r="4" fill="var(--accent)"/><circle cx="93" cy="112" r="4" fill="var(--brand)"/>`;
 if(type==='growth')body=`<g stroke="var(--border)" fill="none"><path d="M48 248H398M48 198H398M48 148H398M48 98H398M48 48H398M98 48v200M148 48v200M198 48v200M248 48v200M298 48v200M348 48v200"/><rect x="48" y="48" width="350" height="200" rx="8"/></g><path data-trace pathLength="1" d="M68 224c35 0 29-47 65-47s40 22 72-13 25-42 60-42 37-47 64-47 28-23 49-23" stroke="var(--brand)" stroke-width="2" fill="none"/><g fill="var(--surface)" stroke="var(--brand)"><circle cx="133" cy="177" r="5"/><circle cx="205" cy="164" r="5"/><circle cx="329" cy="75" r="5"/></g><rect x="78" y="67" width="123" height="30" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="90" y="86" font-size="10" fill="var(--muted)" font-family="monospace">INTEREST, OVER TIME</text><text x="56" y="282" font-size="8" fill="var(--muted)" font-family="monospace">ILLUSTRATIVE BUYER JOURNEY</text>`;
 if(type==='world')body=`<defs><pattern id="world-dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="var(--muted)" opacity=".4"/></pattern></defs><path d="m20 93 36-27 44-8 35 14 28 31-12 25-34 6-14 28-27-9-18-30-24-8Zm97 77 32 2 16 31-12 49-20 36-15-42-16-43ZM181 84l32-17 25 18 8 29-18 14-21-17-22 9Zm26 49 35 1 32 37-18 49-27 12-26-31-10-39Zm39-44 50-33 79 7 44 29-12 38-48 15-25-18-21 24-32-13-16-29Zm64 66 25-9 27 21-5 24-27 3Zm48 61 35-6 27 21-10 28-38 1-20-21Z" fill="url(#world-dots)"/><g fill="none" stroke="var(--border)"><path d="M62 86Q224 12 316 160M108 124q107-42 208 36M316 160q22 40 68 74" stroke-dasharray="3 5"/><ellipse cx="220" cy="154" rx="205" ry="129"/></g><circle cx="316" cy="160" r="5" fill="var(--brand)"/><circle cx="316" cy="160" r="11" fill="none" stroke="var(--brand)" opacity=".4"/><text x="244" y="191" fill="var(--muted)" font-family="monospace" font-size="9">INDIA · WORLDWIDE</text>`;
 return `<svg class="graphic" viewBox="0 0 440 320" fill="none" aria-hidden="true">${body}</svg>`;
}
function logo(){return '<a class="brand" href="index.html" aria-label="Aitia Media home"><img src="assets/apple-touch-icon.png" width="36" height="36" alt=""><span class="wordmark">Aitia media</span></a>'}
function navigation(active) {
  const links = [
    ['home','index','Home'], ['consulting','business-consulting','Consulting'],
    ['services','services','Services'], ['work','work','Work'], ['about','about','About']
  ];
  const menu = links.map(([key,slug,label])=>`<a href="${slug}.html"${active===key?' aria-current="page"':''}>${label}</a>`).join('');
  return `<header class="masthead inset">${logo()}
    <nav class="nav" aria-label="Main navigation">${menu}
      <button class="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open navigation menu">Menu</button>
      <a class="nav-cta" href="contact.html"${active==='contact'?' aria-current="page"':''}>Let's talk</a>
      <button class="theme-toggle" aria-label="Switch to dark mode">☾</button>
    </nav>
    <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">
      ${menu}<a href="contact.html">Contact</a>
      ${practices.slice(1).map(s=>`<a href="${s.slug}.html">${s.name}</a>`).join('')}
    </nav>
  </header>`;
}

const outreachEmail = 'outreach@aitiamedia.com';
const businessPhone = '';
function contactLinks() {
  const phone = businessPhone ? `<a href="tel:${businessPhone.replace(/[^+0-9]/g, '')}">${businessPhone}</a>` : '';
  return `<a href="mailto:${outreachEmail}">${outreachEmail}</a>${phone}
    <a href="https://www.linkedin.com/company/aitiamedia/" target="_blank" rel="noopener noreferrer">Aitia Media on LinkedIn</a>`;
}
function complianceLinks() {
  return `<nav class="footer-column compliance-links" aria-labelledby="trust-heading">
    <h2 class="kicker" id="trust-heading">Compliance</h2>
    <a href="gdpr.html" aria-label="GDPR privacy notice">GDPR</a>
    <a href="ccpa.html" aria-label="CCPA privacy notice">CCPA</a>
    <a href="mailto:${outreachEmail}?subject=SOC%202%20documentation%20enquiry" title="Request SOC 2 documentation">SOC 2</a>
    <a href="mailto:${outreachEmail}?subject=ISO%20documentation%20enquiry" title="Request ISO documentation">ISO</a>
  </nav>`;
}
function footer() {
  return `<footer class="footer inset"><div class="footer-grid site-directory">
    <div class="footer-brand">${logo()}<p>Business consulting, marketing and web development.</p></div>
    <nav class="footer-column" aria-label="Explore"><h2 class="kicker">Explore</h2><a href="about.html">About us</a><a href="services.html">All services</a><a href="work.html">Our work</a><a href="contact.html">Contact us</a></nav>
    <nav class="footer-column" aria-label="Services"><h2 class="kicker">Services</h2>${practices.map(s => `<a href="${s.slug}.html">${s.name}</a>`).join('')}</nav>

    ${complianceLinks()}
    <div class="footer-column footer-contact"><h2 class="kicker">Contact</h2>${contactLinks()}</div>
  </div><div class="footer-bottom"><span>© <span data-year>2026</span> Aitia Media</span><nav class="footer-policies" aria-label="Site policies"><a href="privacy.html">Privacy Policy</a><a href="cookie-policy.html">Cookie Policy</a></nav><div class="theme-switch" role="group" aria-label="Color theme"><button data-theme-choice="light" aria-label="Light theme" aria-pressed="true">☀</button><button data-theme-choice="system" aria-label="System theme" aria-pressed="false">▣</button><button data-theme-choice="dark" aria-label="Dark theme" aria-pressed="false">☾</button></div></div></footer>`;
}
function cta(service) {
  return `<div class="divider"></div><section class="cta inset">
    <span class="kicker">Talk to Aitia Media</span>
    <h2>What would you like<br><em>to change?</em></h2>
    <p>Tell us what’s working, where you’re stuck and what a good result would look like for your business.</p>
    ${service ? briefLink(service,'Discuss this service') : '<a class="btn primary" href="contact.html">Start a conversation</a>'}
  </section>`;
}

const search = require('./search.cjs');
const questions = require('./questions.cjs');
const consulting = require('./consulting.cjs');
const {createHash} = require('node:crypto');
const versions = new Map();
function asset(file){
  if(!versions.has(file)){
    const bytes = fs.readFileSync(path.join(root,'assets',file));
    versions.set(file,createHash('sha256').update(bytes).digest('hex').slice(0,10));
  }
  return `assets/${file}?v=${versions.get(file)}`;
}
function layout(title,desc,active,body){
  return {title:active==='home' ? 'Business Consulting & Digital Services | Aitia Media' : title+' | Aitia Media',desc,active,body};
}
function renderPage(slug,{title,desc,active,body}){
  const service = [...practices,...offerings].find(s=>s.slug===slug);
  const parent = service?.group && practices.find(p=>p.name===service.group);
  return `<!doctype html><html lang="en"><head>
    <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${search.escape(title)}</title>
    <meta name="description" content="${search.escape(desc)}">
    ${search.head(slug,title,desc,service,parent,outreachEmail)}
    <meta name="theme-color" content="#F2F3F5">
    <link rel="icon" href="favicon.ico?v=3" sizes="16x16 32x32 48x48">
    <link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png?v=3">
    <link rel="apple-touch-icon" href="assets/apple-touch-icon.png?v=3">
    <link rel="preload" href="assets/bricolage-latin.woff2" as="font" type="font/woff2" crossorigin>
    <script>try{let t=localStorage.getItem('aitia-theme')||'light';document.documentElement.dataset.theme=t==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):t}catch(e){}</script>
    ${['theme.css','layout.css','services.css',...(active==='home'?['campaign.css']:[])].map(file=>`<link rel="stylesheet" href="${asset(file)}">`).join('\n    ')}
    ${active==='home'?`<script src="${asset('campaign.js')}" defer></script><script type="module" src="${asset('home-motion.mjs')}"></script>`:''}
    <script src="${asset('site.js')}" defer></script>
  </head><body><a href="#main" class="skip">Skip to content</a><div class="frame">
    ${navigation(active)}<main id="main">${body}</main>${footer()}</div></body></html>`;
}
function practiceFaq(s){
  if (!questions[s.slug]) return '';
  const consultingPage = s.slug==='business-consulting';
  return `<section class="section inset topic-faq" id="faq">
    <div><span class="kicker">Frequently asked questions</span><h2>${s.name} FAQs</h2>
      ${consultingPage?'<p class="explanation">From the first conversation to the final handover, here’s how a consulting project works.</p><a class="text-link" href="contact.html?service=Business%20Consulting#brief-form">Ask your own question →</a>':''}</div>
    ${faq(questions[s.slug])}
  </section>`;
}
function serviceSelect(){
  const option = s=>`<option value="${search.escape(s.name)}">${search.escape(s.name)}</option>`;
  return `<div class="field"><label for="project-service">What do you need help with?</label>
    <select id="project-service" name="service">
      <option value="Let’s discuss">I’m not sure yet</option>
      <optgroup label="Service areas">${practices.map(option).join('')}</optgroup>
      ${practices.map(s=>`<optgroup label="${s.name}">${children(s).map(option).join('')}</optgroup>`).join('')}
    </select></div>`;
}

function process(){
  const steps = [
    ['Understand','We review your customers, recent results and the decision you need to make.'],
    ['Plan','We agree on the work, who owns it and how you’ll measure progress.'],
    ['Build','We share the first version with your team, take feedback and prepare for launch.'],
    ['Review','We compare results with your goals and recommend what to change next.']
  ];
  return `<div class="process">${steps.map(([name,text],i)=>`<article><span class="step">0${i+1}</span><h3>${name}</h3><p>${text}</p></article>`).join('')}</div>`;
}

function sectionHead(kicker,heading,text=''){return `<div class="section-head"><div><span class="kicker">${kicker}</span><h2>${heading}</h2></div>${text?`<p>${text}</p>`:''}</div>`}
function faq(items){return `<div class="faq">${items.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`}
function pageHero(kicker,title,description,actions=''){return `<section class="page-hero inset"><div class="breadcrumb"><a href="index.html">Home</a><span class="breadcrumbs-separator">/</span><span>${kicker}</span></div><h1 class="reveal">${title}</h1><p class="reveal">${description}</p>${actions?`<div class="actions reveal">${actions}</div>`:''}</section>`}
function projectCover(name, width, height) {
  const designs = {
    bfsi: ['BFSI', 'Fintech Publishers', '#112d28', '#ccf1b4'],
    itech: ['iTech', 'Technology publishing', '#1a2139', '#c4d2ff']
  };
  const [heading, caption, ground, ink] = designs[name];
  const paths = Array.from({length: 36}, (_, index) => {
    const offset = index * 9;
    const curve = name === 'bfsi'
      ? `M${160 + offset} 645 Q${190 + offset} 300 ${590 + offset} 120`
      : `M${90 + offset} 660 C${180 + offset} 330 ${740 - offset} 380 ${840 - offset} 160`;
    return `<path d="${curve}" fill="none" stroke="${ink}" stroke-width="2"/>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 800 600">
    <rect width="800" height="600" fill="${ground}"/>${paths}
    <text x="48" y="82" font-family="Arial,sans-serif" font-size="22" fill="${ink}">${caption}</text>
    <text x="42" y="225" font-family="Georgia,serif" font-size="128" fill="${ink}">${heading}</text>
  </svg>`;
  fs.writeFileSync(path.join(root, 'assets', name + '.svg'), svg);
}
function image(name,alt){return `<img class="placeholder" src="assets/${name}.svg" width="800" height="600" loading="lazy" alt="${alt}">`}
function projects(){return `<div class="project-grid">${[['bfsi','BFSI — Fintech Publishers','bfsi.fintechpublishers.com','A publishing site for banking, insurance and financial technology readers.'],['itech','iTech Publishers','itechpublishers.com','A technology publication with articles and research for IT buyers.']].map(([n,t,url,p])=>`<article class="project-card">${image(n,'')}<div class="project-body"><span class="kicker">Website development</span><h3>${t}</h3><p>${p}</p><a class="text-link" href="https://${url}/" target="_blank" rel="noopener noreferrer" style="font-size:12px;margin-top:20px">Visit website</a></div></article>`).join('')}</div>`}
function serviceBadge(s){
  return `<div class="service-icon">${icon(s.icon)}</div>`;
}

function serviceGrid(){
  return `<div class="service-grid">${practices.map(s=>`<a class="service-card" href="${s.slug}.html">
    ${serviceBadge(s)}<h3>${s.name}</h3><p>${s.summary}</p>
    <span class="text-link">Explore ${s.name} <span aria-hidden="true">${arrow}</span></span>
  </a>`).join('')}</div>`;
}

function directoryCard(s) {
  return `<article class="category-card practice-card"${s.slug==='digital-marketing'?' id="creative"':''}>
    <div class="practice-heading">${serviceBadge(s)}<h2><a href="${s.slug}.html">${s.name}</a></h2></div>
    <p>${s.summary}</p>
    <ul>${children(s).map(item=>`<li><a href="${item.slug}.html">${item.name}<span aria-hidden="true">${arrow}</span></a></li>`).join('')}</ul>
    <a class="text-link" href="${s.slug}.html">Explore ${s.name} <span aria-hidden="true">→</span></a>
  </article>`;
}

const campaignArtwork = `<div class="campaign-print" aria-hidden="true">
  <div class="print-sheet research-sheet"><small>Aitia / Research</small><strong>Client<br>brief</strong><div class="brief-lines"></div></div>
  <div class="print-sheet guide-sheet"><small>Aitia Media / Strategy</small><strong>Growth<br><i>plan.</i></strong><div class="print-fan"></div></div>
  <div class="print-ticket"><img src="assets/favicon-32.png" width="24" height="24" alt=""><span>Market review</span><i></i></div>
</div>`;

const home = `<section class="hero inset agency-hero">
  <div class="intro">
    <p class="studio-line">Aitia Media <span>/</span> Strategy & growth</p>
    <h1>Business<br><em>consulting.</em></h1>
    <div class="hero-copy"><p>We help you decide where to grow and which customers to reach. Then we put the plan to work through B2B campaigns, branding, web development and SEO.</p>
      <div class="actions">${briefLink('Business Consulting','Talk to a consultant')}<a class="btn" href="services.html">Explore services</a></div>
    </div>
  </div>${campaignArtwork}
</section>
${consulting.guide(arrow)}
<section class="section inset" id="services">
  ${sectionHead('Our services','Consulting and digital services.','Start with a business question or choose a specific project for our team.')}
  ${serviceGrid()}
  <div class="band"><div><h3>Already have a brief?</h3><p>Find a specific service, from a market review to a new logo.</p></div><a class="btn" href="services.html">Browse all services</a></div>
</section>
<div class="divider"></div>${campaignCards(b2b,arrow)}
<section class="section inset">${sectionHead('How we work','From the first question<br>to launch and review.')}${process()}</section>
<section class="section inset"><div class="section-head"><div><span class="kicker">Selected work</span><h2>Websites for specialist publishers.</h2></div><a class="text-link" href="work.html">See more work</a></div>${projects()}</section>
<section class="section inset">
  <div class="split"><div><span class="kicker">About Aitia Media</span><h2>What happens after<br>the strategy meeting?</h2>
    <p class="explanation">Our consultants work with the people who design your brand, build your website and run your campaigns. If the plan calls for a new offer, we can carry it through to the first landing page and sales conversation.</p>
    <a class="text-link" href="about.html">How our team works</a></div>
    <div class="detail-art">${graphic('plan')}</div></div>
</section>
<section class="section inset">
  <div><span class="kicker">Frequently asked questions</span><h2>Before we begin.</h2><a class="text-link faq-more" href="business-consulting.html#faq">All consulting questions →</a></div>
  ${faq([
    ['When is business consulting useful?', 'If sales have slowed, a launch is approaching or two markets look equally promising, a consultant can help you compare the options, decide what to test first and agree on a way to measure it.'],
    ['Can we start with consulting alone?','Yes. We can review a business decision, compare your options and give you a plan that your own team can carry out.'],
    ['What if we only need a website, a logo or SEO?','You can start with a single service. Share your current site or brand materials, the audience you serve and what you want to improve.'],
    ['Can you work with our list of target accounts?','Yes. We can plan a B2B campaign around your priority accounts, buyer roles, regions and qualification criteria.'],
    ['How do we agree on timing and cost?','Send a brief with your goal, budget range and preferred launch date. We’ll discuss the scope, deliverables, fees and schedule with you before work begins.']
  ])}
</section>${cta()}`;

const servicesPage = `${pageHero('Services','Consulting &<br><span class="red">digital services.</span>','Choose a service to see what’s included, what we’ll need from you and what your team will receive.')}
<section class="section inset practice-directory" aria-label="Service directory">
  <div class="category-grid">${practices.slice(0,3).map(directoryCard).join('')}</div>
  <div class="category-grid">${practices.slice(3).map(directoryCard).join('')}</div>
</section>
<section class="section inset">${sectionHead('Working together','How a project runs.')}${process()}</section>${cta()}`;

const about = `${pageHero('About','About <span class="red">Aitia Media.</span>','We’re a business consulting and digital services team. We help companies decide where to grow and build the campaigns, websites and brands that support that decision.')}
<section class="section inset"><div class="split">
  <p class="large-copy">“We need more leads.”<br><em>That’s where the conversation starts.</em></p>
  <div><span class="kicker">Our approach</span><p>We ask which leads became customers, what made them choose you and where the other conversations ended. The answers might point to a different audience, a clearer offer or a simpler enquiry form.</p>
    <p class="explanation">We use that evidence to recommend where to start and what to leave for later.</p>
    <a class="text-link" href="business-consulting.html">Explore business consulting</a>
  </div></div></section>
<section class="section inset"><div class="split"><div class="detail-art">${graphic('web')}</div>
  <div><span class="kicker">Working with us</span><h2>One project or a wider plan.</h2>
  <p class="explanation">Some teams bring us a specific brief, such as a new visual identity or a technical SEO audit. Others ask us to plan a launch, build the site and run outreach with their sales team. We agree who handles each part before we begin.</p>
  <a class="text-link" href="services.html">See our services</a></div>
</div></section>
<section class="section inset">${sectionHead('How we work','What to expect.')}${process()}</section>${cta()}`;

const work=`${pageHero('Our work','Websites &<br><span class="red">brand design.</span>','Explore the publishing websites and visual identity work in our portfolio.')}<section class="section inset">${sectionHead('Website development','Sites for specialist readers.')}${projects()}<div class="category-grid" style="margin-top:24px">${[['Fintech Publishers','fintechpublishers.com'],['Martech Publishers','martechpublishers.com'],['SalesTech Publishers','salestechpublishers.com']].map(([n,u])=>`<article class="category-card"><span class="kicker">Website development</span><h3>${n}</h3><a class="text-link" href="https://${u}/" target="_blank" rel="noopener noreferrer">Explore website</a></article>`).join('')}</div></section><section class="section inset"><div class="split"><div><span class="kicker">Creative work</span><h2>SwaadUp brand identity.</h2><p style="margin:24px 0">See how the logo, colours and other visual elements work together in the original design files.</p><a class="btn" href="https://drive.google.com/drive/folders/1XQl9ClGCZy1a7Rsyl90OE4lp7WI1FcJL" target="_blank" rel="noopener noreferrer">View creative archive</a></div><div class="detail-art">${graphic('brand')}</div></div></section>${cta()}`;
const contact=`${pageHero('Contact','Let’s talk <span class="red">business.</span>','Share the decision you’re facing or the work you need. We’ll use your brief to discuss the scope, timeline and budget.')}<section class="section inset"><div class="contact-grid"><aside class="contact-note"><h2>Talk to Aitia Media</h2><p>Email us directly or prepare a project brief to send from your email app.</p><div class="contact-methods">${contactLinks()}</div></aside><div class="letter"><div class="letter-inner"><div class="letter-top"><span class="mono muted" data-letter-date>Let's get started</span><span class="stamp" aria-hidden="true">✉</span></div><h2 class="letter-title">Hey Aitia,</h2><form id="brief-form"><div class="form-grid"><div class="field"><label for="name">Your name *</label><input id="name" name="name" placeholder="Your full name" autocomplete="name" required maxlength="100"></div><div class="field"><label for="email">Work email *</label><input id="email" name="email" type="email" placeholder="you@company.com" autocomplete="email" required maxlength="254"></div></div><div class="field"><label for="company">Company</label><input id="company" name="company" placeholder="Your company name" autocomplete="organization" maxlength="150"></div>${serviceSelect()}<div class="field"><label for="message">A little about your project *</label><textarea id="message" name="message" required minlength="10" maxlength="1500" placeholder="What would you like to change? Include any deadlines or budget range…"></textarea><span class="counter"><span id="message-count">0</span> / 1500</span></div><div class="form-row"><p>Prepare your brief here, then review it in your email app before sending.</p><button class="btn brand-btn" type="submit">Prepare my brief</button></div><p class="status" id="form-status" role="status"></p><div class="draft-preview" hidden><label for="brief-preview">Your project brief</label><textarea id="brief-preview" readonly aria-label="Prepared project brief"></textarea><div class="actions"><a class="btn primary" id="email-brief" href="mailto:${outreachEmail}">Open email draft</a><button class="btn" id="copy-brief" type="button">Copy brief</button><a class="btn primary" href="https://www.linkedin.com/company/aitiamedia/" target="_blank" rel="noopener noreferrer">Open LinkedIn</a></div></div></form></div></div></div></section>`;
const pages = {
  'index.html':layout('Aitia Media','Plan your next market, improve sales and reach new customers with Aitia Media’s business consulting, B2B marketing, website design, branding and SEO services.','home',home),
  'services.html':layout('Consulting, Marketing, Web & SEO Services','Explore Aitia Media’s consulting, B2B services, SEO, marketing, website development and branding services.','services',servicesPage),
  'about.html':layout('About us','Meet Aitia Media and learn how we approach business consulting, marketing, design and web development.','about',about),
  'work.html':layout('Our work','Explore selected websites and brand identity work from Aitia Media.','work',work),
  'contact.html':layout('Contact','Email Aitia Media or prepare a brief for a consulting engagement, website, brand, SEO project or B2B campaign.','contact',contact)
};
function serviceHero(s,parent) {
  const trail = `<a href="services.html">Services</a>${parent ? `<span class="breadcrumbs-separator">/</span><a href="${parent.slug}.html">${parent.name}</a>`:''}`;
  const title = s.slug==='seo' ? 'Search Engine Optimisation <span class="red">(SEO)</span>' : s.name;
  if(s.slug==='business-consulting') {
    return pageHero(trail,'Business <span class="red">Consulting</span>', 'We help business owners and sales teams decide which customers to target, where to spend their budget and how to turn an idea into a plan they can test.',briefLink(s.name,s.action)+'<a class="text-link" href="#sample-plan">View a sample plan</a><a class="text-link" href="#faq">Consulting FAQs</a>');
  }
  return pageHero(trail,title,s.summary,briefLink(s.name,s.action||'Discuss this service') +
    `<a class="text-link" href="${parent ? parent.slug+'.html' : 'services.html'}">${parent ? 'More in '+parent.name : 'All services'}</a>`);
}
function introduction(s){
  return `<section class="section inset"><div class="detail-intro">
    <div><span class="kicker">${s.short||'How we help'}</span><h2>${s.question||s.intro}</h2>
      <p>${s.body}</p><ul class="checklist">${s.items.map(item=>`<li>${item}</li>`).join('')}</ul></div>
    <div class="detail-art">${graphic(s.art)}<div class="tag-list">${s.tags.map(tag=>`<span class="tag">${tag}</span>`).join('')}</div></div>
  </div></section>`;
}
function relatedServices(items) {
  return `<section class="section inset">${sectionHead('Related services','You may also need')}
    <div class="category-grid">${items.map(s=>`<a class="category-card related-service" href="${s.slug}.html">
      <h3>${s.name} <span aria-hidden="true">${arrow}</span></h3><p>${s.summary}</p></a>`).join('')}</div>
  </section>`;
}
for (const s of practices) {
  const [exampleHeading,exampleText] = s.example;
  const body = `${serviceHero(s)}${introduction(s)}
    <section class="section inset">${sectionHead('Choose a service', s.slug==='b2b-services'?'B2B campaigns':s.name+' services')}
      <div class="service-grid">${children(s).map(item=>`<a class="category-card related-service" href="${item.slug}.html">
        <h3>${item.name} <span aria-hidden="true">${arrow}</span></h3><p>${item.summary}</p></a>`).join('')}</div>
    </section>
    ${s.slug==='business-consulting' ? consulting.example() : `<section class="section inset"><div class="split">
      <div><span class="kicker">Example project</span><h2>${exampleHeading}</h2></div><p class="example-copy">${exampleText}</p>
    </div></section>`}
    ${practiceFaq(s)}
    ${relatedServices(s.related.map(practiceBySlug))}${cta(s.name)}`;
  const titles = {'business-consulting':'Business Consulting & Growth Strategy', 'b2b-services':'B2B Lead & Demand Generation Services', seo:'SEO Services & Search Optimisation', 'brand-identity':'Brand Strategy, Logo & Identity Design','digital-marketing':'Digital Marketing Services','web-development':'Website & App Development Services'};
  pages[s.slug+'.html'] = layout(titles[s.slug],s.summary,s.slug==='business-consulting'?'consulting':'services',body);
}
for (const s of offerings) {
  const parent = practices.find(p=>p.name===s.group);
  const details = s.features || [['Scope',s.scope],['What to bring',s.inputs],['What you receive',s.delivery]];
  const siblings = children(parent).filter(item=>item!==s);
  const body = `${serviceHero(s,parent)}${s.features?introduction(s):''}
    <section class="section inset">
      ${sectionHead(s.group,s.features?'How the campaign works':'What’s included')}
      <div class="detail-features">${details.map(([h,p])=>`<article class="feature"><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
    </section>
    ${practiceFaq(s)}
    ${s.features?`<section class="section inset">${sectionHead('Before launch','Campaign questions')}${faq([
      ['What should we include in our brief?', 'Share your target industries, buyer roles, regions, account exclusions and timeline. If you have a list of named accounts or content ready for distribution, tell us about it.'],
      ['How do we agree on lead quality?', 'We agree on qualifying questions, required fields and rejection rules with your sales team. We also decide what information should accompany each contact.'],
      ['How do you set the campaign budget?', 'We consider the audience, geography, qualification requirements and the work involved in producing content. We confirm the deliverables, schedule and price with you before launch.']
    ])}</section>`:''}
    <section class="section inset">
      ${sectionHead('Related services','More in '+parent.name)}
      <div class="brief-links"><a class="text-link" href="${parent.slug}.html">${parent.name} overview</a>
        ${siblings.map(item=>`<a class="text-link" href="${item.slug}.html">${item.name}</a>`).join('')}
      </div>
    </section>${cta(s.name)}`;
  pages[s.slug+'.html'] = layout(s.name,s.summary,'services',body);
}

for (const [slug, [title, summary, sections]] of Object.entries(policies)) {
  const text = sections.map(([heading, content]) => `<h2>${heading}</h2><p>${content}</p>`).join('');
  pages[slug + '.html'] = layout(title, summary, '', pageHero('Privacy', title, summary) +
    `<section class="section inset"><div class="legal-copy">${text}</div></section>`);
}
fs.mkdirSync(path.join(root,'dist'),{recursive:true});
for(const name of ['bfsi','itech'])projectCover(name,800,600);
function publish(file,content) {
  fs.writeFileSync(path.join(root,file),content);
  fs.writeFileSync(path.join(root,'dist',file),content);
}
for (const [file, page] of Object.entries(pages)) publish(file,renderPage(file.slice(0,-5),page));
for (const [file, content] of Object.entries(search.discovery(Object.keys(pages)))) publish(file,content);

fs.copyFileSync(path.join(root,'_redirects'), path.join(root,'dist','_redirects'));
fs.copyFileSync(path.join(root,'favicon.ico'),path.join(root,'dist','favicon.ico'));
fs.cpSync(path.join(root,'assets'),path.join(root,'dist','assets'),{recursive:true});
fs.writeFileSync(path.join(root,'dist','404.html'),renderPage('404',layout('Page not found','This page could not be found.','',`${pageHero('404','A little off track.','The page you’re looking for is not here. Let’s get you back to Aitia.', '<a class="btn primary" href="index.html">Back to home</a>')}`)));
console.log(`Built ${Object.keys(pages).length} pages and a 404 page into dist/.`);
