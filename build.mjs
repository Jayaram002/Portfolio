import {readFile,mkdir,writeFile,cp,rm} from 'node:fs/promises';
const src = Object.fromEntries(await Promise.all(['seed.json','index.html','style.css','client.js'].map(async n=>[n,await readFile('src/'+n,'utf8')])));
try { src.heroArt=(await readFile('src/hero.webp')).toString('base64'); } catch(e) { if(e.code!=='ENOENT') throw e; }
await rm('dist',{recursive:true,force:true});
await mkdir('dist/server',{recursive:true});
try { await cp('.openai','dist/.openai',{recursive:true}); } catch(e) { if(e.code!=='ENOENT') throw e; }
await cp('drizzle','dist/drizzle',{recursive:true});
const out = 'const assets = '+JSON.stringify(src)+';\n'+await readFile('src/worker.js','utf8');
await writeFile('dist/server/index.js',out);
