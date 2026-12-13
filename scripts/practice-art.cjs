// Small diagrams in the same line style as the B2B illustrations.
const label = (x,y,text) => `<text x="${x}" y="${y}" font-size="11" fill="var(--muted)" font-family="Geist Mono,monospace">${text}</text>`;
const lines = (x,y,widths) => widths.map((w,i)=>`<path d="M${x} ${y+i*12}h${w}" stroke="var(--border)" stroke-width="4" stroke-linecap="round"/>`).join('');
const chrome = `<rect x="39" y="40" width="362" height="236" rx="14" fill="var(--surface)" stroke="var(--muted)"/>
  <path d="M39 72h362" stroke="var(--border)"/>
  <g fill="var(--muted)"><circle cx="58" cy="56" r="3"/><circle cx="70" cy="56" r="3"/><circle cx="82" cy="56" r="3"/></g>`;

module.exports = {
  plan: `<rect x="33" y="34" width="374" height="252" rx="12" stroke="var(--border)" fill="var(--canvas)"/>
    ${Array.from({length:19},(_,i)=>`<path d="M53 ${64+i*11}h334" stroke="var(--border)" stroke-dasharray="1 10" stroke-linecap="round"/>`).join('')}
    <path d="M80 223V120Q80 92 111 92H190" stroke="var(--muted)" stroke-dasharray="4 5"/>
    <path d="M102 223H325Q354 223 354 191V119" stroke="var(--muted)" stroke-dasharray="4 5"/>
    <path data-trace pathLength="1" d="M83 223H147Q175 223 175 195V180Q175 151 202 151H255Q284 151 284 122V114Q284 92 309 92H354" stroke="var(--brand)" stroke-width="3"/>
    <g fill="var(--surface)" stroke="var(--brand)" stroke-width="2"><circle cx="80" cy="223" r="7"/><circle cx="226" cy="151" r="7"/><circle cx="354" cy="92" r="7"/></g>
    <circle cx="354" cy="92" r="19" stroke="var(--brand)"/>
    ${label(62,251,'REVIEW')}${label(212,183,'TEST')}${label(330,60,'LAUNCH')}`,
  search: `${chrome}
    <rect x="65" y="91" width="310" height="37" rx="18" stroke="var(--border)" fill="var(--canvas)"/>
    <g stroke="var(--brand)" stroke-width="2"><circle cx="87" cy="108" r="6"/><path d="m92 113 5 5"/></g>
    ${label(112,113,'SEARCH')}${lines(73,174,[150,121])}${lines(73,230,[178,135])}
    <path d="M72 161h88M72 217h65" stroke="var(--brand)" stroke-width="5" stroke-linecap="round"/>
    <circle cx="309" cy="187" r="42" fill="var(--surface)" stroke="var(--brand)" stroke-width="3"/>
    <path d="m340 218 25 25" stroke="var(--brand)" stroke-width="8" stroke-linecap="round"/>
    <path data-trace pathLength="1" d="m286 186 15 15 29-29" stroke="var(--brand)" stroke-width="3"/>`,
  web: `${chrome}
    <rect x="64" y="100" width="116" height="14" rx="4" fill="var(--text)"/>
    ${lines(66,137,[153,123,144,104])}<rect x="64" y="197" width="76" height="26" rx="13" fill="var(--brand)"/>
    <rect x="245" y="98" width="129" height="146" rx="6" fill="var(--canvas)" stroke="var(--border)"/>
    <g transform="translate(268 121)"><rect width="102" height="171" rx="16" fill="var(--surface)" stroke="var(--muted)" stroke-width="2"/>
    <rect x="34" y="7" width="34" height="5" rx="3" fill="var(--text)"/>
    <rect x="12" y="23" width="78" height="55" rx="4" stroke="var(--brand)" fill="var(--brand-soft)"/>
    <path d="m13 69 25-26 18 16 12-12 22 21" stroke="var(--brand)"/>
    ${lines(15,95,[72,61,53])}<rect x="13" y="135" width="48" height="16" rx="8" fill="var(--brand)"/></g>`,
  brand: `<g transform="translate(55 67) rotate(-8 125 91)">
    <rect width="250" height="182" rx="8" fill="var(--canvas)" stroke="var(--border)"/>
    <text x="15" y="116" font-family="Georgia,serif" font-size="115" fill="var(--text)">Aa</text>
    <path d="M12 40h152M12 116h152" stroke="var(--brand)" stroke-dasharray="2 4"/>${label(20,158,'TYPE STUDY')}</g>
    <g transform="translate(221 40) rotate(10 74 114)">
    <rect width="148" height="228" rx="7" fill="var(--surface)" stroke="var(--muted)"/>
    ${['#aa1127','#e1ddd2','#293d38'].map((color,i)=>`<rect x="12" y="${12+59*i}" width="124" height="53" rx="3" fill="${color}"/>`).join('')}
    ${label(14,207,'COLOUR STUDY')}</g>`
};
