const SEED = JSON.parse(assets['seed.json']);
const DEMOS = {phish:['https://phishguard-jayaram-26.futurebarracuda16.chatgpt.site',true],orbit:['https://orbit-campaign-lab-jayaram.futurebarracuda16.chatgpt.site',true],village:['https://jayaram002.github.io/Village-Health-System-2.0/',false]};
const TYPES = new Set(['hero','projects','timeline','skills','contact','text']);
const CSP = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'self'; form-action 'self'";
const MARK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#373bea"/><text x="32" y="42" font-family="monospace" font-weight="bold" font-size="29" fill="#ffffff" text-anchor="middle">JB</text></svg>';
function response(body, status=200, type='application/json; charset=utf-8') {
  return new Response(type.startsWith('application/json') ? JSON.stringify(body) : body, {status,headers:{
    'Content-Type':type,'Cache-Control':'private, no-store','Content-Security-Policy':CSP,
    'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'
  }});
}
function safeLink(value) {
  if (!value) return '';
  try { const u = new URL(value); return u.protocol === 'https:' && !u.username && !u.password ? u.href : ''; }
  catch { return ''; }
}
function id(v, used) {
  if (typeof v !== 'string' || !/^[a-z][a-z0-9-]{0,48}$/.test(v) || used.has(v)) throw Error('Invalid or duplicate block ID.');
  used.add(v); return v;
}
const str = (v, n) => typeof v === 'string' ? v.trim().slice(0,n) : '';
function validate(value) {
  if (!value || !Array.isArray(value.sections) || !value.sections.length || value.sections.length > 16) throw Error('Keep between 1 and 16 sections.');
  const used = new Set();
  return {
    theme: ['cobalt','olive','lime','blue','coral'].includes(value.theme) ? value.theme : 'cobalt',
    sections: value.sections.map(s=>{
      if (!s || !TYPES.has(s.type) || !Array.isArray(s.items) || s.items.length > 30) throw Error('Invalid section or too many cards.');
      const title = str(s.title,120); if (!title) throw Error('Every section needs a title.');
      return {id:id(s.id,used),type:s.type,hidden:s.hidden===true,title,kicker:str(s.kicker,80),body:str(s.body,1500),note:str(s.note,1200),
        items:s.items.map(i=>{
          if (!i) throw Error('Invalid card.');
          const title = str(i.title,150); if (!title) throw Error('Every card needs a title.');
          const url=safeLink(str(i.url,600));
          const demoUrl=safeLink(str(i.demoUrl,600));
          if (str(i.demoUrl,600) && !demoUrl) throw Error('Use an HTTPS URL for the demo.');
          if (str(i.url,600) && !url) throw Error('Use HTTPS URLs for links.');
          return {id:id(i.id,used),hidden:i.hidden===true,title,body:str(i.body,2000),detail:str(i.detail,3000),label:str(i.label,100),tags:str(i.tags,350),url,demoUrl,demoPrivate:i.demoPrivate===true,graphic:str(i.graphic,24)};
        })};
    })
  };
}
function addDemoDefaults(p) {
  return {...p,sections:p.sections.map(s=>({...s,items:s.items.map(i=>{
    const fallback=s.type==='projects' ? DEMOS[i.id] : undefined;
    if (typeof i.demoUrl==='string' || !Array.isArray(fallback)) return i;
    return {...i,demoUrl:fallback[0],demoPrivate:fallback[1]};
  })}))};
}
async function current(db) {
  if (!db) return {portfolio:addDemoDefaults(SEED),revision:0};
  const row = await db.prepare('SELECT body, revision FROM portfolio WHERE id = 1').first();
  return row ? {portfolio:addDemoDefaults(JSON.parse(row.body)),revision:row.revision} : {portfolio:addDemoDefaults(SEED),revision:0};
}
function visible(portfolio) {
  return {...portfolio,sections:portfolio.sections.filter(s=>!s.hidden).map(s=>({...s,items:s.items.filter(i=>!i.hidden)}))};
}
function isOwner(request,env) {
  const wanted=env.PORTFOLIO_OWNER_EMAIL?.trim().toLowerCase(), email=request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
  return Boolean(wanted && email && request.headers.get('oai-authenticated-user-id') && email === wanted);
}
async function limitedJSON(request) {
  const rawLength=Number(request.headers.get('content-length'));
  if (rawLength > 160000 || !request.body) throw Error('Save too large or empty.');
  const reader=request.body.getReader(); const decoder=new TextDecoder(); let total=0,result='';
  while (true) {
    const {value,done}=await reader.read();
    if(done) break;
    total+=value.byteLength;
    if(total>160000) { await reader.cancel(); throw Error('Save too large.'); }
    result+=decoder.decode(value,{stream:true});
  }
  return JSON.parse(result+decoder.decode());
}
export default {
 async fetch(request,env) {
  try {
   const {pathname,origin}=new URL(request.url);
   const owner=isOwner(request,env);
   if (request.method==='GET') {
    if (pathname==='/api/session') return response({signedIn:!!request.headers.get('oai-authenticated-user-id'),owner});
    if (pathname==='/api/portfolio') {const now=await current(env.DB);return response({portfolio:visible(now.portfolio)});}
    if (pathname==='/api/editor') {
     if(!owner) return response({error:'Sign in with the owner’s ChatGPT account.'},403);
     if(!env.DB) return response({error:'Persistent storage is not available.'},503);
     return response(await current(env.DB));
    }
    if(pathname==='/' || pathname==='/edit' || pathname==='/resume') return response(assets['index.html'],200,'text/html; charset=utf-8');
    if(pathname==='/style.css') return response(assets['style.css'],200,'text/css; charset=utf-8');
    if(pathname==='/app.js') return response(assets['client.js'],200,'text/javascript; charset=utf-8');
    if(pathname==='/hero.webp' && assets.heroArt){ const bytes=Uint8Array.from(atob(assets.heroArt),c=>c.charCodeAt(0)); return new Response(bytes,{headers:{'Content-Type':'image/webp','Cache-Control':'public, max-age=86400','X-Content-Type-Options':'nosniff'}}); }
    if(pathname==='/mark.svg') return response(MARK,200,'image/svg+xml');
   }
   if(request.method==='PUT' && pathname==='/api/editor'){
    if(!owner) return response({error:'Owner access required.'},403);
    if(request.headers.get('origin')!==origin || !/^application\/json\b/i.test(request.headers.get('content-type')||'')) return response({error:'Only same-origin JSON saves are allowed.'},403);
    if(!env.DB) return response({error:'Persistent storage is not available.'},503);
    let data,p;
    try {data=await limitedJSON(request);p=validate(data.portfolio);if(!Number.isSafeInteger(data.revision)||data.revision<0) throw Error('Invalid revision.');}
    catch(e){return response({error:e instanceof SyntaxError?'Invalid JSON.':e.message},400);}
    const body=JSON.stringify(p);
    const sql=data.revision===0
      ? 'INSERT OR IGNORE INTO portfolio (id,body,revision) VALUES (1,?,1)'
      : 'UPDATE portfolio SET body=?,revision=revision+1 WHERE id=1 AND revision=?';
    const values=data.revision===0 ? [body] : [body,data.revision];
    const result=await env.DB.prepare(sql).bind(...values).run();
    if(result.meta.changes!==1) return response({error:'Another tab saved first. Copy any unsaved changes before refreshing.'},409);
    return response({portfolio:p,revision:data.revision+1});
   }
   return response({error:'Not found.'},404);
  } catch { return response({error:'The portfolio service is temporarily unavailable.'},503); }
 }
};
