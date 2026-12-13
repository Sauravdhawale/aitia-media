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
function scene(viewBox, inside) {
  return `<svg class="scene" viewBox="${viewBox}" aria-hidden="true" fill="none" stroke-linejoin="round">${inside}</svg>`;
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
module.exports = function studio(){
  return `<div class="campaign-grid">
    <div class="capabilities"><h3>Who works on your project?</h3>
      <p>Our consultants, marketers, designers and developers work from the same brief. Explore the skills we bring to each project.</p>
      ${tracks()}<button type="button" class="motion-control" aria-pressed="false">Pause motion</button>
    </div>
    <div class="market-time"><h3>Working across time zones</h3>${world()}</div>
  </div>`;
};
