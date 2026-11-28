import fs from 'node:fs/promises';
import path from 'node:path';

const [owner, repository] = (process.env.GITHUB_REPOSITORY || 'Devloper-ANIK/NEXUS-CREATIVE').split('/');
if (!owner || !repository || !/^[\w.-]+$/.test(owner) || !/^[\w.-]+$/.test(repository)) {
  throw new Error('GITHUB_REPOSITORY must be owner/repository');
}

const base = `/${repository}`;
const pagesUrl = `https://${owner}.github.io${base}`;
const sourceUrl = JSON.parse(await fs.readFile('frontend/assets/data/site.json', 'utf8')).url;
const output = 'pages';

await fs.rm(output, {recursive: true, force: true});
await fs.cp('dist', output, {recursive: true});
await fs.writeFile(path.join(output, '.nojekyll'), '');

const localPaths = '(?:assets/|services/|projects/|index\\.html|about\\.html|services\\.html|portfolio\\.html|how-we-work\\.html|contact\\.html|enquiry\\.html|confirmation\\.html|privacy-policy\\.html|terms\\.html|sitemap\\.html|404\\.html|project\\.html)';
const rootString = new RegExp(`(["'${String.fromCharCode(96)}])/(?=${localPaths})`, 'g');
const htmlAttribute = /(\b(?:href|src|action|poster)=["'])\/(?!\/)/gi;

async function transform(directory) {
  for (const entry of await fs.readdir(directory, {withFileTypes: true})) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) { await transform(file); continue; }
    if (!/\.(?:html|js|css|json|xml|txt)$/.test(entry.name)) continue;
    let content = await fs.readFile(file, 'utf8');
    content = content.replaceAll(sourceUrl, pagesUrl);
    content = content.replace(htmlAttribute, `$1${base}/`);
    content = content.replace(rootString, `$1${base}/`);
    if (entry.name === 'robots.txt') content = content.replace('Disallow: /confirmation.html', `Disallow: ${base}/confirmation.html`);
    await fs.writeFile(file, content);
  }
}
await transform(output);
console.log(`Prepared GitHub Pages at ${pagesUrl}/`);
