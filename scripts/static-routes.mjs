import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { routeMeta, siteUrl } from '../src/route-meta.mjs';
const template = await readFile('dist/index.html','utf8');
const esc = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
function page(meta,url) {
  return template.replace(/<title>.*?<\/title>/s, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/s, `$1${esc(meta.description)}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/s, `$1${url}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/s, `$1${url}$2`)
    .replace(/(<meta\s+(?:property="og:title"|name="twitter:title")\s+content=")[^"]*(")/gs, `$1${esc(meta.title)}$2`)
    .replace(/(<meta\s+(?:property="og:description"|name="twitter:description")\s+content=")[^"]*(")/gs, `$1${esc(meta.description)}$2`);
}
const urls=[];
for (const [path,meta] of Object.entries(routeMeta)) {
  const suffix=path==='/'?'':path.slice(1)+'/';
  const url=siteUrl+suffix;
  await mkdir('dist/'+suffix,{recursive:true});
  await writeFile('dist/'+suffix+'index.html',page(meta,url));
  urls.push(url);
}
await writeFile('dist/404.html',template.replace(/(<meta\s+name="robots"\s+content=")[^"]*(")/s,'$1noindex, follow$2'));
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>`  <url><loc>${u}</loc></url>`).join('\n')+'\n</urlset>\n');
