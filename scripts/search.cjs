const base = 'https://aitiamedia.com';
const urlFor = slug => base + '/' + (slug === 'index' ? '' : slug);
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const logo = `${base}/assets/aitia-logo.png`;

function head(slug, title, description, service, parent, email) {
  if (slug==='404') return '<meta name="robots" content="noindex">';
  const url = urlFor(slug);
  const org = {'@id':base+'/#organisation'};
  const site = {'@id':base+'/#website'};
  const type = {about:'AboutPage',contact:'ContactPage',services:'CollectionPage',work:'CollectionPage'}[slug] || 'WebPage';
  const page = {'@type':type,'@id':url+'#page',url,name:title,description,isPartOf:site,inLanguage:'en',publisher:org};
  const graph = [
    {'@type':'Organization',...org,name:'Aitia Media',url:base+'/',logo,email,sameAs:['https://www.linkedin.com/company/aitiamedia/']},
    {'@type':'WebSite',...site,name:'Aitia Media',url:base+'/',publisher:org,inLanguage:'en'},page
  ];
  if (service) {
    page.mainEntity = {'@id':url+'#service'};
    graph.push({'@type':'Service',...page.mainEntity,name:service.name,serviceType:service.name,url,description:service.summary,provider:org});
  }
  if (slug !== 'index') {
    const trail = [['Home','index']];
    if (service) trail.push(['Services','services']);
    if (parent) trail.push([parent.name,parent.slug]);
    trail.push([service?.name || title.split(' | ')[0],slug]);
    page.breadcrumb = {'@id':url+'#breadcrumbs'};
    graph.push({'@type':'BreadcrumbList',...page.breadcrumb,itemListElement:trail.map(([name,path],idx)=>({
      '@type':'ListItem',position:idx+1,name,item:urlFor(path)
    }))});
  }
  const structured = JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c');
  return `<link rel="canonical" href="${url}">
    <meta property="og:site_name" content="Aitia Media">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${escape(title)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:image" content="${logo}">
    <meta property="og:image:alt" content="Aitia Media logo">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="${escape(title)}">
    <meta name="twitter:description" content="${escape(description)}">
    <meta name="twitter:image" content="${logo}">
    <script type="application/ld+json">${structured}</script>`;
}

function discovery(files) {
  const urls = files.map(file=>urlFor(file.replace(/\.html$/,'')));
  return {
    'robots.txt':`User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`,
    'sitemap.xml':`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url=>`  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`
  };
}
module.exports = {head,discovery,escape};
