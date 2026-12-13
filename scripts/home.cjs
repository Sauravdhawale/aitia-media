// The homepage shares the site's navigation, directory data and contact workflow.
const consulting = require('./consulting.cjs');
const studio = require('./campaign-cards.cjs');
const steps = [
  ['Discover','We look at your customers, recent sales and where deals slow down.'],
  ['Decide','Together we pick one opportunity, a budget and a way to measure the result.'],
  ['Launch','We build the campaign, website or brand materials and test them with buyers.'],
  ['Review','We compare enquiries and sales with your starting point and decide what to change.']
];
const questions = [
  ['When should I hire a business consultant?', 'A consultant can help when growth has stalled, you’re considering a new market or your team disagrees on where to invest. Bring the decision you need to make and what you’ve tried so far.'],
  ['What will I receive after a consulting project?', 'For a strategy engagement, we compare the options, explain our recommendation and put the work in order. You get a plan with owners, milestones and a way to track results.'],
  ['Can we hire you for a single service?', 'Yes. You can start with a website, a brand refresh, an SEO audit or a B2B campaign. We’ll agree on the deliverables and how they fit the work your own team handles.'],
  ['Can you work with our existing sales team?', 'Yes. Sales can share target accounts, buyer roles and examples of good enquiries. We agree on qualification rules and how your team will receive and follow up with each lead.'],
  ['How much will the work cost?', 'The fee depends on the research, design, development and campaign work involved. Share your priority, budget range and deadline so we can propose a scope and price for your review.'],
  ['What happens in the first conversation?', 'We’ll ask who you sell to, what needs to change and how you’ll recognise a good result. That gives us enough context to recommend a first step and agree on the time and information it needs.']
];
const label = title=>`<span class="field-label">${title}</span>`;

function trail() {
  const nodes = [[125,107],[375,78],[625,88],[875,26]];
  const path = 'M0 123 Q62 122 125 107 C239 78 255 54 375 78 S520 121 625 88 S784 8 875 26 Q937 42 1000 6';
  return `<svg viewBox="0 0 1000 150" fill="none" class="route-line" aria-hidden="true">
    <path d="${path}" stroke="var(--border)" stroke-width="1.2"/>
    <path d="${path}" class="route-trace" stroke="var(--brand)" stroke-width="1.4" pathLength="1"/>
    ${nodes.map(([x,y])=>`<g transform="translate(${x},${y})"><path d="M0 0V147" stroke="var(--border)" stroke-dasharray="3 5"/><circle r="11" fill="var(--paper)" stroke="var(--brand)"/><circle r="4" fill="var(--brand)"/></g>`).join('')}
  </svg>`;
}

function cover(tech) {
  // Two distinct line studies for Aitia's publishing projects.
  const paths = Array.from({length:40},(_,i)=>tech
    ? `<ellipse cx="445" cy="222" rx="${118+i*.8}" ry="197" transform="rotate(${i*3.6} 445 222)"/>`
    : `<path d="M${-100+i*20} 405Q${228+i*10} ${280-i*5} ${288+i*11} ${297-i*7}T${697+i*15} -48"/>`
  ).join('');
  return `<div class="editorial-cover ${tech?'tech':'finance'}" aria-hidden="true">
    <span>${tech?'Technology':'Financial services'} &nbsp; / &nbsp; Publishing</span>
    <b>${tech?'iTech':'BFSI'}</b>
    <svg viewBox="0 0 640 360" fill="none" stroke="currentColor" stroke-width="1.2">${paths}</svg>
  </div>`;
}

module.exports = function home({practices,children,arrow,icon,faq,briefLink}) {
  const shelf = ['business-consulting','b2b-services','digital-marketing','web-development','brand-identity','seo']
    .map(slug=>practices.find(s=>s.slug===slug));
  return `<section class="summit" aria-label="Aitia Media">
    <div class="summit-scene" aria-hidden="true"><img src="assets/aitia-summit.webp" alt="" width="1983" height="793" fetchpriority="high"></div>
    <div class="summit-copy">
      ${label('Business consulting & digital services')}
      <h1>A clearer path<br><em>to growth.</em></h1>
      <p>We help you choose the right market, reach B2B buyers and build the brand, website and campaigns that bring in business.</p>
      <div class="summit-actions">${briefLink('Business Consulting',`Talk to a consultant ${arrow}`)}
        <a href="#services" class="under-link">Explore services <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 1v13m-5-5 5 5 5-5"/></svg></a>
      </div>
    </div>
  </section>
  <nav class="service-shelf" aria-label="Service areas">
    ${shelf.map(s=>`<a class="service-card" href="${s.slug}.html">${icon(s.icon)}<span>${s.name}</span></a>`).join('')}
  </nav>
  <section class="home-block service-atlas" id="services">
    <div class="atlas-intro">
      ${label('Our services')}<h2>How we can <em>help.</em></h2>
      <p>Get a second opinion on a business decision, or bring us in to deliver the work.</p>
      <a class="under-link" href="services.html">All services ${arrow}</a>
      <img class="engraving" width="900" height="600" src="assets/aitia-compass.webp" loading="lazy" alt="">
    </div>
    <div class="atlas-list">${shelf.map((s,i)=>`<details name="practice" ${i===0?'open':''}>
      <summary><span class="index-num">0${i+1}</span>${s.name}<i aria-hidden="true"></i></summary>
      <div class="atlas-body">
        <p>${s.summary}</p>
        <div class="atlas-links">${children(s).map(item=>`<a href="${item.slug}.html">${item.name}</a>`).join('')}</div>
        <a class="under-link" href="${s.slug}.html">Explore ${s.name} ${arrow}</a>
      </div>
    </details>`).join('')}</div>
  </section>
  ${consulting.guide(arrow)}
  <section class="home-block method">
    <div class="block-heading"><div>${label('Our approach')}<h2>From a question <em>to a plan.</em></h2></div>
    <a href="business-consulting.html#sample-plan" class="under-link">View a sample plan ${arrow}</a></div>
    ${trail()}
    <ol>${steps.map(([title,desc],i)=>`<li><span class="index-num">0${i+1}</span><h3>${title}</h3><p>${desc}</p></li>`).join('')}</ol>
  </section>
  <section class="home-block work-show">
    <div class="block-heading"><div>${label('Portfolio')}<h2>Selected <em>work.</em></h2></div>
    <a class="under-link" href="work.html">View our work ${arrow}</a></div>
    <div class="cover-pair">${[
      ['BFSI — Fintech Publishers','bfsi.fintechpublishers.com','A publishing website for banking, insurance and financial technology readers.'],
      ['iTech Publishers','itechpublishers.com','A technology publication where IT buyers can explore articles and research.']
    ].map(([name,url,description],i)=>`<a href="https://${url}/" target="_blank" rel="noopener noreferrer">
      ${cover(!!i)}<h3>${name} ${arrow}</h3><p>${description}</p></a>`).join('')}</div>
  </section>
  <section class="home-block studio">
    <div class="block-heading"><div>${label('About Aitia Media')}<h2>One team, <em>from start to finish.</em></h2></div>
    <a class="under-link" href="about.html">About us ${arrow}</a></div>
    ${studio()}
  </section>
  <section class="home-block home-faq" id="faq">
    <div>${label('FAQs')}<h2>Before <em>we begin.</em></h2><a class="under-link" href="business-consulting.html#faq">All consulting questions ${arrow}</a></div>
    ${faq(questions)}
  </section>
  <section class="home-block final-note">
    ${label('Start a conversation')}<h2>What’s next <em>for your business?</em></h2>
    <div class="summit-actions"><a class="btn primary" href="contact.html">Tell us about it ${arrow}</a>
    <a class="under-link" href="mailto:outreach@aitiamedia.com">outreach@aitiamedia.com</a></div>
  </section>`;
};
