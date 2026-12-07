import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
export const pages=['index.html','termos/index.html','privacidade/index.html','cookies/index.html'];
export function preparePreview(dir='dist'){
 for(const page of pages){const path=resolve(dir,page);let h=readFileSync(path,'utf8');if(!h.includes('name="robots" content="noindex,nofollow"'))throw Error('Prévia sem noindex: '+page);if(/rel="canonical"|property="og:url"/.test(h))throw Error('Origem de produção não confirmada.');}
 writeFileSync(resolve(dir,'robots.txt'),'User-agent: *\nDisallow: /\n');
 writeFileSync(resolve(dir,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n');
 console.log('SEO de prévia preparado. Indexação bloqueada; origem definitiva pendente.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)preparePreview();
