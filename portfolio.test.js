import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import {readFile} from 'node:fs/promises';
const assets=Object.fromEntries(await Promise.all(['seed.json','index.html','style.css','client.js'].map(async s=>[s,await readFile('src/'+s,'utf8')])));
const {default:app} = await import('data:text/javascript;base64,'+Buffer.from('const assets = '+JSON.stringify(assets)+';\n'+await readFile('src/worker.js','utf8')).toString('base64'));
const base='https://portfolio.test';
const ownerHeaders={'oai-authenticated-user-id':'user-test','oai-authenticated-user-email':'owner@example.test'};
const request=(path,init)=>new Request(base+path,init);
function env(){
 const db=new DatabaseSync(':memory:');
 db.exec(readFileSync('drizzle/0000_portfolio.sql','utf8'));
 return {PORTFOLIO_OWNER_EMAIL:'owner@example.test',DB:{
  prepare(sql) {const s=db.prepare(sql); return {
   first:async()=>s.get(),
   bind(...args){return {run:async()=>({meta:{changes:Number(s.run(...args).changes)}})};}
  };}
 }};
}
const save=(e,body,headers=ownerHeaders,origin=base)=>app.fetch(request('/api/editor',{
 method:'PUT',headers:{...headers,origin,'content-type':'application/json'},body:JSON.stringify(body)
}),e);
test('public page, public seed and initial access',async()=>{
 const e=env(), page=await app.fetch(request('/'),e);
 assert.equal(page.status,200);assert.match(await page.text(),/Owner login/);
 const data=await (await app.fetch(request('/api/portfolio'),e)).json();
 assert.equal(data.portfolio.sections.find(x=>x.id==='work').items.length,7);
 const denied=await app.fetch(request('/api/editor'),e);
 assert.equal(denied.status,403);
});
test('owner save persists section and card order, edited fields, and hidden elements stay private',async()=>{
 const e=env(), body=await (await app.fetch(request('/api/editor',{headers:ownerHeaders}),e)).json();
 const s=body.portfolio.sections;
 s.unshift(s.splice(1,1)[0]);s[0].items.reverse();s[0].items[0].body='Updated project description';
 s[0].items[1].hidden=true;s[2].hidden=true;body.portfolio.theme='blue';
 const saved=await save(e,body);assert.equal(saved.status,200);assert.equal((await saved.json()).revision,1);
 const stored=await (await app.fetch(request('/api/editor',{headers:ownerHeaders}),e)).json();
 assert.equal(stored.portfolio.sections[0].items[1].hidden,true);
 assert.equal(stored.portfolio.sections[0].items[0].body,'Updated project description');
 assert.equal(stored.portfolio.theme,'blue');
 const publicCopy=(await (await app.fetch(request('/api/portfolio'),e)).json()).portfolio;
 assert.equal(publicCopy.sections[0].id,'work');assert.equal(publicCopy.sections[0].items[0].id,'traffix');
 assert(!publicCopy.sections.some(x=>x.hidden));assert.equal(publicCopy.sections[0].items.length,6);
 assert.equal((await save(e,body)).status,409);
});
test('non-owner, missing identity, and cross-origin writes are denied',async()=>{
 const e=env();
 assert.equal((await save(e,{},{})).status,403);
 assert.equal((await save(e,{}, {'oai-authenticated-user-email':'owner@example.test'})).status,403);
 assert.equal((await save(e,{}, {...ownerHeaders,'oai-authenticated-user-email':'other@example.test'})).status,403);
 assert.equal((await save(e,{},ownerHeaders,'https://other.test')).status,403);
});
test('rejects unsupported URLs and duplicate IDs',async()=>{
 const e=env();
 const body=await (await app.fetch(request('/api/editor',{headers:ownerHeaders}),e)).json();
 body.portfolio.sections[0].items[0].url='javascript:alert(1)';
 assert.equal((await save(e,body)).status,400);
 body.portfolio.sections[0].items[0].url='https://example.test/';
 body.portfolio.sections[1].id=body.portfolio.sections[0].id;
 assert.equal((await save(e,body)).status,400);
});
test('résumé route, demo access labels, and owner removal of a seeded demo',async()=>{
 const e=env();const resume=await app.fetch(request('/resume'),e);assert.equal(resume.status,200);
 const body=await (await app.fetch(request('/api/editor',{headers:ownerHeaders}),e)).json();
 const projects=body.portfolio.sections.find(x=>x.id==='work').items;
 assert.equal(projects.find(x=>x.id==='village').demoPrivate,false);
 assert.equal(projects.find(x=>x.id==='orbit').demoPrivate,true);
 projects.find(x=>x.id==='orbit').demoUrl='';
 const result=await save(e,body);assert.equal(result.status,200);
 const p=(await (await app.fetch(request('/api/portfolio'),e)).json()).portfolio;
 assert.equal(p.sections.find(x=>x.id==='work').items.find(x=>x.id==='orbit').demoUrl,'');
});
