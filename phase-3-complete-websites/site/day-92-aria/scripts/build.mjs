import {cpSync,copyFileSync,existsSync,mkdirSync,readdirSync,unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const project=join(dirname(fileURLToPath(import.meta.url)),'..');
copyFileSync(join(project,'src','index.template.html'),join(project,'index.html'));
execFileSync(process.execPath,[join(project,'node_modules','vite','bin','vite.js'),'build'],{cwd:project,stdio:'inherit'});
const deployAssets=join(project,'assets');
mkdirSync(deployAssets,{recursive:true});
if(existsSync(deployAssets))for(const file of readdirSync(deployAssets))if(/^index-.*\.(?:js|css)$/.test(file))unlinkSync(join(deployAssets,file));
cpSync(join(project,'dist','assets'),deployAssets,{recursive:true});
const builtIndex=join(project,'dist','index.html');
copyFileSync(builtIndex,join(project,'index.html'));
for(const route of ['story','schedule','travel','gallery','rsvp']){
  const directory=join(project,route);mkdirSync(directory,{recursive:true});copyFileSync(builtIndex,join(directory,'index.html'));
}
console.log('GitHub Pages files written to the site root and all route fallbacks.');
