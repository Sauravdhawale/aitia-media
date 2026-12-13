const channels = {
  Strategy: ['Market research', 'Business strategy', 'Positioning', 'Sales planning', 'Go-to-market', 'Customer profiles'],
  Marketing: ['B2B campaigns', 'Email', 'SEO', 'Paid ads', 'Social media', 'Webinars'],
  Creative: ['Brand identity', 'Web development', 'E-commerce', 'Logo design', 'Landing pages', 'Brand kits']
};
const cities = [
  ['Pune', 'Asia/Kolkata', 211.55, 68.21],
  ['London', 'Europe/London', 149.89, 33.84],
  ['New York', 'America/New_York', 88.33, 45.09]
];
const drawings = {
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-8 12-8 12 0m1-14c4 0 4 6 0 6m1 2q4 0 4 5"/>',
  spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  layers: '<path d="m2 8 10-5 10 5-10 5Zm0 5 10 5 10-5M2 18l10 5 10-5"/>'
};
function scene(viewBox, inside) {
  return `<svg class="scene" viewBox="${viewBox}" aria-hidden="true" fill="none" stroke-linejoin="round">${inside}</svg>`;
}
function sheet() {
  return `<div class="brief-art" aria-hidden="true">
    <div class="account-list"><b>Your business</b>${['Customers','Budget','Goals'].map(label=>`<span><i>✓</i>${label}</span>`).join('')}</div>
    <div class="brief-route"></div><div class="brief-cover"><small>AITIA MEDIA</small><strong>Action<br><em>plan.</em></strong><i></i></div>
  </div>`;
}
function conveyor() {
  return `<div class="distribution" aria-hidden="true"><div class="mini-guide"><small>FIELD GUIDE</small><b>Buyer<br><em>insights.</em></b></div>
    <div class="branches"><i></i></div><div class="channels">${['Publisher','Email','Webinar'].map(name=>`<span>${name}</span>`).join('')}</div></div>`;
}
function filterButton(name, attr, first) {
  return `<button type="button" ${attr}="${name}" aria-pressed="${first}">${name}</button>`;
}
function tracks() {
  const rows = Object.entries(channels).map(([group,names],i)=>{
    const chips = names.map(name=>`<span class="tool-chip"><i></i>${name}</span>`).join('');
    return `<div class="ticker" data-row="${group}"><div class="track" style="--direction:${i===1?'reverse':'normal'}"><div>${chips}</div><div aria-hidden="true">${chips}</div></div></div>`;
  }).join('');
  return `<div class="tracks">${rows}</div><div class="controls" aria-label="Filter capabilities">${['All',...Object.keys(channels)].map((n,i)=>filterButton(n,'data-filter',i===0)).join('')}</div>`;
}
function world() {
  const markers = cities.map(([name,zone,x,y],i)=>`<g data-pin="${name}" class="pin" style="${i?'display:none':''}" transform="translate(${x} ${y})"><circle class="ping" r="9"/><circle r="3" fill="var(--brand)"/></g>`).join('');
  return scene('0 0 300 150',`<image href="assets/market-map.svg" width="300" height="150"/>${markers}`)+
    `<div class="clockline"><div class="controls">${cities.map(([n,z],i)=>`<button type="button" data-city="${n}" data-zone="${z}" aria-pressed="${i===0}">${n}</button>`).join('')}</div><time data-clock></time></div>`;
}
function dock(services,arrow) {
  return `<nav class="service-directory" aria-label="Explore B2B services">${services.map(({name,slug,icon:shape})=>`<a href="${slug}.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${drawings[shape]}</svg><span>${name}</span><i aria-hidden="true">${arrow}</i></a>`).join('')}</nav>`;
}
module.exports = function campaignCards(services,arrow) {
  const panels = [
    ['Business consulting','From business goals to an action plan',sheet()],
    ['Capabilities','What our team does',tracks()],
    ['Content syndication','How a guide reaches buyers',conveyor()],
    ['Market hours','Plan across time zones',world()],
    ['Campaigns','Explore B2B services',dock(services,arrow)]
  ];
  return `<section class="campaign-grid" aria-label="How Aitia Media works">${panels.map(([label,title,art])=>`<article class="campaign-card"><div class="campaign-heading"><span>${label}</span><h2>${title}</h2></div>${art}</article>`).join('')}<button type="button" class="motion-control" aria-pressed="false">Pause motion</button></section>`;
};
