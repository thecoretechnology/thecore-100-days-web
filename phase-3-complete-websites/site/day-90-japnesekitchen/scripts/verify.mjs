import {access,readFile,readdir} from 'node:fs/promises';
import {join} from 'node:path';

const root=new URL('..',import.meta.url).pathname;
const routes=['index.html','menu/index.html','our-story/index.html','reservations/index.html','contact/index.html','links/index.html','terms/index.html','privacy/index.html','accessibility/index.html','cookies/index.html','for-ai-agents/index.html'];
const required=[...routes,'assets/css/style.css','assets/js/app.js','assets/favicon.svg','assets/images/6adf6c0170e548ab.avif','assets/images/cd9a771fe5bba468.avif','assets/images/0f0d33f704c1fbc9.avif','assets/images/1b803adec8b39002.avif','assets/images/31a718288a66f884.avif'];
for(const file of required)await access(join(root,file));

const html=await readFile(join(root,'index.html'),'utf8');
const js=await readFile(join(root,'assets/js/app.js'),'utf8');
if(!html.includes('/thecore-100-days-web/phase-3-complete-websites/site/day-90-japnesekitchen/'))throw Error('Incorrect GitHub Pages base path');
for(const token of ['id="our-story"','id="full-menu"','id="experiences"','id="reservations"','menuPage','storyPage','reservationsPage'])if(!js.includes(token))throw Error(`Missing page or section ${token}`);
const images=(await readdir(join(root,'assets/images'))).filter(file=>file.endsWith('.avif'));
if(images.length<20)throw Error('Original asset set incomplete');
console.log(`Build verified: ${routes.length} routes, ${images.length} original image assets, GitHub Pages base path configured.`);
