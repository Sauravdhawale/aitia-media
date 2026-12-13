const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..','dist');let count=0,errors=[];
for(const name of fs.readdirSync(root).filter(x=>x.endsWith('.html'))){const html=fs.readFileSync(path.join(root,name),'utf8');const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);if(new Set(ids).size!==ids.length)errors.push(`${name}: duplicate IDs`);if((html.match(/<h1\b/g)||[]).length!==1)errors.push(`${name}: expected one H1`);for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){const url=m[1];if(/^(https?:|data:|mailto:)/.test(url))continue;const [file,hash]=url.split('#');const clean=file.split('?')[0];const target=clean?path.resolve(root,clean):path.join(root,name);if(!fs.existsSync(target))errors.push(`${name}: missing ${url}`);if(hash&&fs.existsSync(target)&&!fs.readFileSync(target,'utf8').includes(`id="${hash}"`))errors.push(`${name}: missing anchor ${url}`)}for(const s of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(s[1],{filename:name});count++}
new vm.Script(fs.readFileSync(path.join(root,'assets','site.js'),'utf8'));
for(const font of ['bricolage-latin.woff2','geist-mono-latin.woff2'])if(!fs.existsSync(path.join(root,'assets',font)))errors.push(`Missing font ${font}`);
const readPage = slug => fs.readFileSync(path.join(root,slug+'.html'),'utf8');
const directory = readPage('services').split('<main id="main">')[1].split('</main>')[0];
const home = readPage('index');
const contact = readPage('contact');
for(const {name,slug} of require('./practices.cjs')){
  if(!home.includes(`class="service-card" href="${slug}.html"`)) errors.push(`Missing home card for ${name}`);
  if(!contact.includes(`name="service" value="${name}"`)) errors.push(`Missing contact choice for ${name}`);
}
const services = [...new Set([...directory.matchAll(/href="([\w-]+)\.html"/g)].map(match=>match[1]))].filter(x=>!['contact','index'].includes(x));
for(const slug of services){
  const content = readPage(slug);
  const choice = content.match(/contact\.html\?service=([^"#]+)#brief-form/);
  const heading = content.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1].replace(/<[^>]*>/g,'');
  if(!choice || !heading?.includes(decodeURIComponent(choice[1]))) errors.push(`Check contact choice for ${slug}`);
}
for(const [,slug] of require('./catalog.cjs')) if(!services.includes(slug))errors.push(`Missing directory link to ${slug}`);
new vm.Script(fs.readFileSync(path.join(root,'assets','campaign.js'),'utf8'));
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(`Passed: ${count} pages, ${services.length} service enquiry links, navigation, assets, unique IDs, headings and JS syntax.`);
