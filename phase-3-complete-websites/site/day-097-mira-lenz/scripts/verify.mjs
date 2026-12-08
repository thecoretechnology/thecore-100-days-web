import{existsSync,readFileSync}from'node:fs';import{fileURLToPath}from'node:url';import{resolve,dirname}from'node:path';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const pages=['index.html','work/index.html','about/index.html','contact/index.html','privacy/index.html','work/orbital-trust-atlas/index.html','work/kilnwork/index.html','work/grade-house/index.html','work/lumen-the-lacemaker/index.html'];
const assets=['assets/style.css','assets/app.js','assets/eb07c3f58beabe88.avif','assets/e865b7b58cc087e4.avif','assets/c6f4989cf662259b.avif','assets/34c75baafeb82860.avif','assets/7e080576dc598979.avif','assets/home-secondary.avif'];
const missing=[...pages,...assets].filter(x=>!existsSync(resolve(root,x)));if(missing.length)throw new Error(`Missing: ${missing.join(', ')}`);
for(const page of pages){const html=readFileSync(resolve(root,page),'utf8');if(!html.includes('/thecore-100-days-web/phase-3-complete-websites/site/day-097-mira-lenz/'))throw new Error(`Bad base path: ${page}`)}
console.log(`Verified ${pages.length} routes and ${assets.length} core assets.`);
