import{spawn}from'node:child_process';
const child=spawn(process.execPath,[new URL('../node_modules/vite/bin/vite.js',import.meta.url).pathname,'--host','127.0.0.1','--port','4196'],{stdio:'inherit'});
process.on('SIGINT',()=>child.kill('SIGINT'));
