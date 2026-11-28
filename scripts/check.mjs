import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
async function walk(dir){return (await Promise.all((await fs.readdir(dir,{withFileTypes:true})).map(e=>e.isDirectory()?walk(path.join(dir,e.name)):path.join(dir,e.name)))).flat();}
const files=await walk('dist'),pages=files.filter(f=>f.endsWith('.html')),errors=[];
const titles=new Set(),descriptions=new Set();
for(const file of pages){const html=await fs.readFile(file,'utf8'),title=html.match(/<title>(.*?)<\/title>/s)?.[1],description=html.match(/name="description" content="([^"]+)"/)?.[1];if(!title||titles.has(title))errors.push(`Missing or repeated title: ${file}`);titles.add(title);if(!description||descriptions.has(description))errors.push(`Missing or repeated description: ${file}`);descriptions.add(description);if((html.match(/<h1(?:\s|>)/g)||[]).length!==1)errors.push(`Expected one h1: ${file}`);const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);if(new Set(ids).size!==ids.length)errors.push(`Duplicate HTML IDs: ${file}`);
 for(const match of html.matchAll(/\b(?:href|src)="([^"#]*)[^\"]*"/g)){let ref=match[1].replace(/&amp;/g,'&');if(!ref||!ref.startsWith('/'))continue;ref=ref.split('?')[0];const target=path.join('dist',ref);try{await fs.access(target);}catch{errors.push(`Broken local reference ${ref} in ${file}`);}}
 for(const match of html.matchAll(/<img\b([^>]+)>/g)){if(!/\balt=/.test(match[1]))errors.push(`Image missing alt in ${file}`);}
 if(/href="#"/.test(html))errors.push(`Empty action link in ${file}`);
}
for(const f of (await walk('frontend/assets/js')).filter(f=>f.endsWith('.js')))execFileSync(process.execPath,['--check',f]);
const total=files.reduce(async(sum,file)=>await sum+(await fs.stat(file)).size,Promise.resolve(0));
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log(`PASS: ${pages.length} HTML pages, unique metadata, local links/assets, image alternatives, HTML IDs and JavaScript syntax. Total static output: ${Math.round(await total/1024)} KiB.`);
