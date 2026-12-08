import{cpSync,copyFileSync,rmSync}from'node:fs';import{execFileSync}from'node:child_process';
const root=new URL('../',import.meta.url);copyFileSync(new URL('../src/index.template.html',import.meta.url),new URL('../index.html',import.meta.url));
execFileSync(process.execPath,[new URL('../node_modules/vite/bin/vite.js',import.meta.url).pathname,'build'],{cwd:root,stdio:'inherit'});
rmSync(new URL('../build',import.meta.url),{recursive:true,force:true});cpSync(new URL('../dist/build',import.meta.url),new URL('../build',import.meta.url),{recursive:true});copyFileSync(new URL('../dist/index.html',import.meta.url),new URL('../index.html',import.meta.url));
console.log('GitHub Pages files written.');
