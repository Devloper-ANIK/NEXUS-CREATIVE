import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
import {execFileSync} from 'node:child_process';
import {templates} from './templates.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');process.chdir(root);
const readJson=async f=>JSON.parse(await fs.readFile(f,'utf8'));
const site=await readJson('frontend/assets/data/site.json'),services=await readJson('frontend/assets/data/services.json');
if(!/^https:\/\//.test(site.url))throw new Error('Configure an HTTPS site URL');
const projects=(await Promise.all(services.map(s=>readJson(`frontend/assets/data/portfolio/${s.id}.json`)))).flat();
const ids=new Set();
for(const p of projects){if(!/^[a-z0-9-]+$/.test(p.id)||ids.has(p.id))throw new Error('Project IDs must be unique URL-safe slugs');ids.add(p.id);if(!services.some(s=>s.id===p.service)||!p.title||!p.description||!p.type||!p.alt||!Array.isArray(p.images)||!p.images.length)throw new Error(`Incomplete portfolio entry: ${p.id}`);for(const src of [p.thumbnail,...p.images.map(i=>typeof i==='string'?i:i.src)]){if(!src?.startsWith('/assets/images/portfolio/')||src.includes('..'))throw new Error(`Portfolio media must be a local asset: ${p.id}`);await fs.access('frontend'+src);}if(p.url&&!/^https:\/\//.test(p.url))throw new Error(`External project URLs require HTTPS: ${p.id}`);}
const t=templates(site,services,projects);
const pages={'index.html':t.home(),'about.html':t.about(),'services.html':t.explorer(),'portfolio.html':t.portfolio(),'how-we-work.html':t.how(),'contact.html':t.contact(),'enquiry.html':t.enquiry(),'confirmation.html':t.confirmation(),'privacy-policy.html':t.privacy(),'terms.html':t.terms(),'sitemap.html':t.sitemap(),'404.html':t.notFound(),'project.html':t.projectPage()};
for(const s of services)pages[`services/${s.id}.html`]=t.explorer(s,true);
for(const p of projects)pages[`projects/${p.id}.html`]=t.projectPage(p);
for(const [file,html] of Object.entries(pages)){const target='frontend/'+file;await fs.mkdir(path.dirname(target),{recursive:true});await fs.writeFile(target,html);}
await fs.rm('dist',{recursive:true,force:true});await fs.mkdir('dist',{recursive:true});await fs.cp('frontend','dist',{recursive:true});
await fs.rm('dist/assets/js',{recursive:true});await fs.mkdir('dist/assets/js',{recursive:true});
await build({entryPoints:['frontend/assets/js/main.js'],bundle:true,minify:true,format:'esm',target:['chrome100','firefox100','safari15.4'],outdir:'dist/assets/js',splitting:true,chunkNames:'chunks/[name]-[hash]',legalComments:'external'});
execFileSync(process.execPath,['node_modules/@tailwindcss/cli/dist/index.mjs','-i','frontend/assets/css/main.css','-o','dist/assets/css/main.css','--minify'],{stdio:'inherit'});
const urls=Object.keys(pages).filter(p=>!['404.html','confirmation.html','project.html'].includes(p));
await fs.writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(p=>`<url><loc>${site.url}/${p}</loc></url>`).join('')}</urlset>`);
await fs.writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nDisallow: /confirmation.html\nSitemap: ${site.url}/sitemap.xml\n`);
const csp="default-src 'self'; script-src 'self' https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://www.gstatic.com; font-src 'self'; connect-src 'self' https://api.emailjs.com https://www.google.com/recaptcha/; frame-src https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self' https://chatgpt.com https://*.chatgpt.com; upgrade-insecure-requests";
await fs.writeFile('dist/_headers',`/*\n  Content-Security-Policy: ${csp}\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n/assets/*\n  Cache-Control: public, max-age=3600\n`);
await fs.writeFile('dist/.htaccess',`Options -Indexes\nErrorDocument 404 /404.html\n<IfModule mod_headers.c>\nHeader always set Content-Security-Policy "${csp}"\nHeader always set X-Content-Type-Options "nosniff"\nHeader always set Referrer-Policy "strict-origin-when-cross-origin"\nHeader always set Permissions-Policy "camera=(), microphone=(), geolocation=()"\n</IfModule>\n<IfModule mod_expires.c>\nExpiresActive On\nExpiresByType font/woff2 "access plus 1 year"\nExpiresByType image/jpeg "access plus 1 month"\nExpiresByType image/webp "access plus 1 month"\nExpiresByType text/css "access plus 1 hour"\nExpiresByType application/javascript "access plus 1 hour"\n</IfModule>\n`);
console.log(`Built ${Object.keys(pages).length} HTML pages and ${projects.length} published project pages.`);
