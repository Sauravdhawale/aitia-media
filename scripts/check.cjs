const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..','dist');let count=0,errors=[];
for(const name of fs.readdirSync(root).filter(x=>x.endsWith('.html'))){const html=fs.readFileSync(path.join(root,name),'utf8');const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);if(new Set(ids).size!==ids.length)errors.push(`${name}: duplicate IDs`);if((html.match(/<h1\b/g)||[]).length!==1)errors.push(`${name}: expected one H1`);for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){const url=m[1];if(/^(https?:|data:|mailto:)/.test(url))continue;const [file,hash]=url.split('#');const clean=file.split('?')[0];const target=clean?path.resolve(root,clean.replace(/^\//,'')):path.join(root,name);if(!fs.existsSync(target))errors.push(`${name}: missing ${url}`);if(hash&&fs.existsSync(target)&&!fs.readFileSync(target,'utf8').includes(`id="${hash}"`))errors.push(`${name}: missing anchor ${url}`)}for(const s of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(s[1],{filename:name});count++}
new vm.Script(fs.readFileSync(path.join(root,'assets','site.js'),'utf8'));
for(const font of ['bricolage-latin.woff2','geist-mono-latin.woff2'])if(!fs.existsSync(path.join(root,'assets',font)))errors.push(`Missing font ${font}`);
const readPage = slug => fs.readFileSync(path.join(root,slug+'.html'),'utf8');
const directory = readPage('services').split('<main id="main">')[1].split('</main>')[0];
const home = readPage('index');
const contact = readPage('contact');
// The same masthead should be rendered even on policy pages and the nested 404.
const headerFor = html => html.match(/<header\b[\s\S]*?<\/header>/)?.[0] || '';
const headerLayout = header => header.replace(/ aria-current="(?:page|location)"/g,'').replace(/(href|src)="\//g,'$1="');
const expectedHeader = headerLayout(headerFor(home));
const consultPages = new Set(['business-consulting',...require('./catalog.cjs')
  .filter(([, ,group])=>group==='Business Consulting').map(([,slug])=>slug)]);
const policies = new Set([...Object.keys(require('./policies.cjs')),'404']);
function checkHeader(slug,html) {
  const header=headerFor(html);
  if (!header || headerLayout(header)!==expectedHeader || !header.includes('class="main-links"') ||
      !header.includes('class="theme-toggle"') || !header.includes('aria-controls="mobile-menu"')) {
    errors.push('Inconsistent navigation on '+slug);
  }
  const [desktop,mobile] = header.split('<nav class="mobile-menu"');
  const activeLinks = nav => [...(nav||'').matchAll(/href="([^"]+)" aria-current=/g)].map(m=>m[1]);
  const expected = policies.has(slug) ? null : consultPages.has(slug) ? 'business-consulting'
    : ['index','work','about','contact'].includes(slug) ? slug : 'services';
  const selected=activeLinks(desktop);
  if (selected.length!==(expected?1:0) || (expected && selected[0]!==expected+'.html') ||
      !mobile || activeLinks(mobile).length!==selected.length) errors.push('Check active links on '+slug);
}

for(const {name,slug} of require('./practices.cjs')){
  if(!home.includes(`class="service-card" href="${slug}.html"`)) errors.push(`Missing home card for ${name}`);
  if(!contact.includes(`<option value="${name}"`)) errors.push(`Missing contact choice for ${name}`);
}
const services = [...new Set([...directory.matchAll(/href="([\w-]+)\.html"/g)].map(match=>match[1]))].filter(x=>!['contact','index'].includes(x));
for(const slug of services){
  const content = readPage(slug);
  const choice = content.match(/contact\.html\?service=([^"#]+)#brief-form/);
  const heading = content.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1].replace(/<[^>]*>/g,'');
  if(!choice || !heading?.includes(decodeURIComponent(choice[1])) || !contact.includes(`<option value="${decodeURIComponent(choice[1]).replaceAll('&','&amp;')}"`)) errors.push(`Check contact choice for ${slug}`);
}
for(const [,slug] of require('./catalog.cjs')) if(!services.includes(slug))errors.push(`Missing directory link to ${slug}`);
new vm.Script(fs.readFileSync(path.join(root,'assets','campaign.js'),'utf8'));
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
const titles=new Set(), descriptions=new Set();
if(urls.length!==count-1 || new Set(urls).size!==urls.length) errors.push('Check sitemap count');
if(!fs.readFileSync(path.join(root,'robots.txt'),'utf8').includes('Sitemap: https://aitiamedia.com/sitemap.xml'))errors.push('Sitemap declaration missing');
for (const file of fs.readdirSync(root).filter(file=>file.endsWith('.html'))) {
  const slug=file.slice(0,-5);
  const html=readPage(slug);
  checkHeader(slug,html);
  if (slug==='404') {
    if(!html.includes('name="robots" content="noindex"')) errors.push('404 must be excluded');
    continue;
  }
  const url='https://aitiamedia.com/'+(slug==='index'?'':slug);
  if (!urls.includes(url)||!html.includes(`<link rel="canonical" href="${url}">`)||!html.includes(`property="og:url" content="${url}"`)) errors.push(`Check the canonical URL for ${slug}`);
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
  const desc=html.match(/name="description" content="([^"]+)"/)?.[1];
  if(!title||!desc||titles.has(title)||descriptions.has(desc)) errors.push(`Check title/description for ${slug}`);
  titles.add(title);
  descriptions.add(desc);
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'];
  if(!graph.some(n=>n.url===url&&n['@id']===url+'#page'))errors.push(`Check WebPage URL for ${slug}`);
  if(services.includes(slug)&&!graph.some(n=>n['@type']==='Service'&&n.url===url))errors.push(`Missing Service for ${slug}`);
}
for(const asset of ['aitia-summit.webp','aitia-compass.webp']){
  const bytes=fs.readFileSync(path.join(root,'assets',asset));
  if(bytes.toString('ascii',8,12)!=='WEBP'||!home.includes('assets/'+asset)) errors.push('Check homepage illustration '+asset);
}
for (const file of ['robots.txt','sitemap.xml']){
  if(!fs.readFileSync(path.join(root,file)).equals(fs.readFileSync(path.join(root,'..',file)))) errors.push('Outdated '+file);
}
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(`Passed: ${count} pages, ${services.length} service enquiry links, navigation, assets, unique IDs, headings, JS syntax, sitemap, metadata and structured data.`);
