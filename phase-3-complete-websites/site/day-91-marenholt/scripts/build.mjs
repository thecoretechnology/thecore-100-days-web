import {cpSync, copyFileSync, existsSync, mkdirSync, readdirSync, unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const projectDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const sourceIndex = join(projectDir, 'src', 'index.template.html');
const publicIndex = join(projectDir, 'index.html');
const distDir = join(projectDir, 'dist');

// Vite needs the source entry while building. GitHub Pages needs the compiled
// entry afterwards, so keep both representations explicit and reproducible.
copyFileSync(sourceIndex, publicIndex);
execFileSync(process.execPath, [join(projectDir, 'node_modules', 'vite', 'bin', 'vite.js'), 'build'], {
  cwd: projectDir,
  stdio: 'inherit',
});

const deployAssets=join(projectDir, 'assets');
mkdirSync(deployAssets, {recursive: true});
if(existsSync(deployAssets)){
  for(const file of readdirSync(deployAssets)){
    if(/^index-.*\.(?:js|css)$/.test(file))unlinkSync(join(deployAssets,file));
  }
}
cpSync(join(distDir, 'assets'), deployAssets, {recursive: true});
copyFileSync(join(distDir, 'index.html'), publicIndex);

console.log('GitHub Pages files written to index.html and assets/.');
