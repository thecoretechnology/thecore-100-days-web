import {copyFileSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const project=join(dirname(fileURLToPath(import.meta.url)),'..');
copyFileSync(join(project,'src','index.template.html'),join(project,'index.html'));
const child=spawn(process.execPath,[join(project,'node_modules','vite','bin','vite.js'),'--host','127.0.0.1','--port','4192'],{cwd:project,stdio:'inherit'});
child.on('exit',code=>process.exit(code??0));
