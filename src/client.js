const $=(selector,root=document)=>root.querySelector(selector);
const main=$('#main'), nav=$('#nav'), studio=$('#studio'), dlg=$('#details');
const html=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href=value=>{try{const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password?html(url.href):''}catch{return ''}};
const txt=(value, cls='')=>value?'<p class="'+cls+'">'+html(value)+'</p>':'';
const link=i=>href(i.url)?'<a class="secondary" href="'+href(i.url)+'" target="_blank" rel="noopener noreferrer">'+html(i.title)+'</a>':'';
const typeNames={hero:'Hero',projects:'Projects',timeline:'Timeline',skills:'Skills',contact:'Contact',text:'Text section'};
const shape={
 shield:'<path d="M48 13 77 24v23c0 17-11 27-29 37C30 74 19 64 19 47V24z"/><path d="m35 47 10 10 19-21"/>',
 orbit:'<ellipse cx="48" cy="48" rx="37" ry="17" transform="rotate(-32 48 48)"/><ellipse cx="48" cy="48" rx="37" ry="17" transform="rotate(32 48 48)"/><circle cx="48" cy="48" r="9" fill="currentColor"/><circle cx="76" cy="34" r="4" fill="currentColor"/>',
 gateway:'<rect x="14" y="12" width="24" height="20" rx="4"/><rect x="60" y="12" width="24" height="20" rx="4"/><rect x="37" y="65" width="24" height="20" rx="4"/><path d="M26 32v18h46V32M49 50v15"/>',
 scan:'<path d="M12 36V19h18m36 0h18v17m0 24v17H66m-36 0H12V60M20 49h56"/><circle cx="48" cy="39" r="8"/><path d="M33 66c1-8 8-13 15-13s14 5 15 13"/>',
 cluster:'<circle cx="31" cy="32" r="16"/><circle cx="65" cy="61" r="18"/><circle cx="31" cy="32" r="4" fill="currentColor"/><circle cx="65" cy="61" r="4" fill="currentColor"/><circle cx="73" cy="22" r="5"/><circle cx="22" cy="73" r="6"/>',
 pulse:'<path d="M12 48h19l9-19 13 40 10-21h21"/><rect x="12" y="17" width="72" height="62" rx="12"/>',
 traffic:'<path d="M19 17v62M44 17v62M63 17v62M78 17v62M12 33h72M12 63h72"/><circle cx="44" cy="33" r="7" fill="currentColor"/><circle cx="63" cy="63" r="6" fill="currentColor"/>'
};
const visualFacts={
  shield:['THREAT REVIEW','LOCAL CLASSIFIER','URL','SCORE','REASONS'],
  orbit:['CAMPAIGN LAB','BATCH EVALUATION','500 REQUESTS','EVIDENCE','CSV EXPORT'],
  gateway:['MODEL ROUTER','APPROVED FALLBACK','PROTECT','ROUTE','VERIFY'],
  scan:['DOCUMENT REVIEW','IDENTITY WORKFLOW','OCR','FACE CHECK','RISK'],
  cluster:['CUSTOMER CLUSTERS','K-MEANS WORKFLOW','CLEAN','NORMALIZE','CLUSTER'],
  pulse:['CARE PORTAL','LANGUAGE OPTIONS','ENGLISH','HINDI','TELUGU'],
  traffic:['MOBILITY LAB','SMART-CITY PROTOTYPE','INPUT','SIMULATE','REVIEW']
};
function art(i){
 const k=Object.hasOwn(shape,i.graphic)?i.graphic:'gateway', f=visualFacts[k];
 return '<div class="card-art art-'+k+'" aria-hidden="true"><div class="mock-shell"><div class="mock-top"><span><i></i><i></i><i></i></span><strong>'+f[0]+'</strong><span>ILLUSTRATION</span></div><div class="mock-main"><div class="mock-aside"><small>'+f[1]+'</small>'+f.slice(2).map(x=>'<span>'+x+'</span>').join('')+'</div><svg viewBox="0 0 154 105" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path class="mock-grid" d="M9 15h136M9 39h136M9 63h136M9 87h136M17 5v94M41 5v94M65 5v94M89 5v94M113 5v94M137 5v94"/><g transform="translate(29 5)">'+shape[k]+'</g></svg></div></div></div>';
}
const labStages=[
 {title:'Protect',description:'Mask recognizable sensitive identifiers in the request before it reaches a model.',input:'Employee EMP-12345: How much leave can I carry over?',output:'Employee [EMPLOYEE_ID]: How much leave can I carry over?'},
 {title:'Route',description:'When the approved primary hits a limit, send the same cleaned request to the approved backup.',input:'Primary model: simulated 429 rate limit',output:'Backup accepted the masked request'},
 {title:'Verify',description:'Compare the reply with the question and the fictional HR policy. Off-topic or incorrect answers are withheld.',input:'Candidate reply: You have a 30-day reimbursement window.',output:'Rejected as off-topic. Verified result: up to 5 leave days in this sample policy.'}
];
const techRibbon='<div class="tech-ribbon" aria-label="Featured technologies"><span>PYTHON</span><span>JAVA</span><span>JAVASCRIPT</span><span>SQL</span><span>CHROME EXTENSIONS</span><span>MONGODB</span></div>';
const headline=(value)=>{const s=value||'Software engineering portfolio';const segment='AI & web systems.';if(s.endsWith(segment)&&s!==segment)return html(s.slice(0,-segment.length))+'<em>'+html(segment)+'</em>';const p=s.indexOf('. ');return p<0?html(s):html(s.slice(0,p+1))+' <em>'+html(s.slice(p+2))+'</em>';};
function brand(p){
 document.documentElement.dataset.theme=p.theme || 'cobalt';
 const name=p.sections.find(s=>s.type==='hero')?.title||'Jayaram Buddepu';
 $('#footname').textContent=name;
 const brandText=$('.brand span:last-child');brandText.firstChild.textContent=name;
 document.title=name+' | Engineering Portfolio';
}
const lead=s=>'<div class="head"><div>'+txt(s.kicker,'kicker')+'<h2>'+html(s.title)+'</h2></div>'+txt(s.body)+'</div>';
function portfolioPage(p){
 brand(p);
 const menu=p.sections.filter(s=>['projects','timeline','contact'].includes(s.type)).slice(0,4);
 nav.innerHTML=menu.map(s=>'<a href="#'+html(s.id)+'">'+html(s.type==='projects'?'Projects':s.type==='contact'?'Contact':s.id==='about'?'Profile':s.title)+'</a>').join('')+'<a href="/resume">Résumé</a>';
 const firstWork=p.sections.find(s=>s.type==='projects');
 main.innerHTML=p.sections.map(s=>{
   const attr=' id="'+html(s.id)+'"';
   if(s.type==='hero') return '<section class="hero"'+attr+'><div class="hero-cinema"><div class="hero-media" aria-hidden="true"></div><div class="hero-top"><p class="kicker">'+html(s.title)+' / SOFTWARE ENGINEERING</p><h1>'+headline(s.body)+'</h1>'+txt(s.note,'intro')+'<div class="actions">'+(firstWork?'<a class="primary" href="#'+html(firstWork.id)+'">Explore projects</a>':'')+'<a class="secondary" href="/resume">View résumé</a><button class="secondary" data-walkthrough>Try walkthrough</button></div><div class="hero-links">'+s.items.map(link).join('')+'</div></div><p class="hero-caption">SYSTEMS LAB / INTELLIGATEWAY</p></div>'+techRibbon+'</section>';
   if(s.type==='projects'){
     const categories=[...new Set(s.items.map(i=>i.label).filter(Boolean))];
     const filters=categories.length?'<div class="filters" role="group" aria-label="Filter projects"><button class="filter" data-filter="" aria-pressed="true">All projects</button>'+categories.map(c=>'<button class="filter" data-filter="'+html(c)+'" aria-pressed="false">'+html(c)+'</button>').join('')+'</div>':'';
     const cards=s.items.map(i=>'<article class="card" data-category="'+html(i.label||'')+'"><div class="tile">'+art(i)+'</div><div class="card-inner"><p class="case-meta">'+html(i.label||'Project')+'</p>'+'<h3>'+html(i.title)+'</h3>'+txt(i.body)+tags(i.tags)+'<button class="textbtn" data-detail="'+html(i.id)+'" aria-label="View project: '+html(i.title)+'">View project</button></div></article>').join('');
     return '<section class="band works"'+attr+'>'+lead(s)+filters+'<div class="project-grid">'+cards+'</div></section>';
   }
   if(s.type==='timeline')return '<section class="band"'+attr+'>'+lead(s)+'<div class="timeline">'+s.items.map(i=>'<article><time>'+html(i.label||'')+'</time><div><h3>'+html(i.title)+'</h3>'+txt(i.body)+'</div></article>').join('')+'</div></section>';
   if(s.type==='skills')return '<section class="band"'+attr+'>'+lead(s)+'<div class="skill-grid">'+s.items.map(i=>'<article class="skill"><h3>'+html(i.title)+'</h3>'+txt(i.body)+'</article>').join('')+'</div></section>';
   if(s.type==='contact')return '<section class="band"'+attr+'><div class="contact">'+txt(s.kicker,'kicker')+'<h2>'+html(s.title)+'</h2>'+txt(s.body)+'<div class="actions">'+s.items.map(link).join('')+'</div></div></section>';
   return '<section class="band"'+attr+'>'+lead(s)+txt(s.note,'plain muted')+'</section>';
 }).join('') || '<p class="loading">No sections are visible yet.</p>';
 if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
   const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('arrived');observer.unobserve(entry.target);}}),{threshold:.12});
   main.querySelectorAll('.card,.head').forEach(node=>observer.observe(node));
 }
 const stage=(index)=>{
   const x=labStages[index];
   $('#detail-content').innerHTML='<div class="walk"><p class="kicker">INTELLIGATEWAY / SIMULATED WALKTHROUGH</p><h2 id="detail-title">'+html(x.title)+'</h2>'+txt(x.description)+'<div class="walk-tabs" role="group" aria-label="Walkthrough stages">'+labStages.map((v,i)=>'<button class="secondary" data-stage="'+i+'" aria-pressed="'+String(i===index)+'">'+html(v.title)+'</button>').join('')+'</div><dl class="trace"><div><dt>INPUT</dt><dd>'+html(x.input)+'</dd></div><div><dt>RESULT</dt><dd>'+html(x.output)+'</dd></div></dl><button class="primary" data-stage="'+((index+1)%labStages.length)+'">'+(index===labStages.length-1?'Restart walkthrough':'Next step')+'</button></div>';
 };
 $('#detail-content').addEventListener('click',event=>{
   const button=event.target.closest('[data-stage]');
   if(!button)return;const index=Number(button.dataset.stage);
   if(Number.isInteger(index)&&labStages[index]){stage(index);$('#detail-title').setAttribute('tabindex','-1');$('#detail-title').focus();}
 });
 const existingItems=new Map(p.sections.flatMap(s=>s.items).map(i=>[i.id,i]));
 main.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if('walkthrough' in b.dataset){stage(0);dlg.showModal();return;}
   if('filter' in b.dataset){
     const section=b.closest('section');
     section.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
     section.querySelectorAll('[data-category]').forEach(x=>x.hidden=!!b.dataset.filter&&x.dataset.category!==b.dataset.filter);
   }
   if(b.dataset.detail){
     const i=existingItems.get(b.dataset.detail);if(!i)return;
     $('#detail-content').innerHTML=txt(i.label,'kicker')+'<h2 id="detail-title">'+html(i.title)+'</h2>'+txt(i.body)+txt(i.detail)+tags(i.tags)+(href(i.url)||href(i.demoUrl)?'<div class="actions">'+(href(i.url)?link({...i,title:'View source on GitHub'}):'')+(href(i.demoUrl)?link({url:i.demoUrl,title:i.demoPrivate?'Open private demo':'Open live demo'}):'')+'</div>':'');
     dlg.showModal();
   }
 });
}
function tags(v){const ts=(v||'').split(',').map(s=>s.trim()).filter(Boolean);return ts.length?'<ul class="tags">'+ts.map(s=>'<li>'+html(s)+'</li>').join('')+'</ul>':''}
const api=async(path, init)=>{const r=await fetch(path,init);let data;try{data=await r.json()}catch{throw Error('Could not reach the site service.')}if(!r.ok)throw Error(data.error||'Request failed.');return data;};

let draft, revision, dirty=false, saving=false, moveInfo;
const stateLabel=(m)=>{const n=$('#editor-status');if(n)n.textContent=m;};
function changed(){dirty=true;stateLabel('Unsaved changes');document.documentElement.dataset.theme=draft.theme;}
const createId=()=> 'b-'+crypto.randomUUID();
const field=(id,key,label,value,large=false)=>'<label'+(large?' class="wide"':'')+'>'+label+(large?'<textarea maxlength="3000"':'<input type="text" maxlength="600"')+' data-node="'+id+'" data-key="'+key+'"'+(large?'>'+html(value)+'</textarea>':' value="'+html(value)+'">')+'</label>';
function controls(n,noun,at,max){
 return '<div class="editbar"><button type="button" class="mini handle" data-handle="'+n.id+'" aria-label="Drag '+noun+' '+html(n.title)+'">⠿ Drag</button><strong>'+html(n.title||noun)+'</strong><button class="mini" data-action="up" data-id="'+n.id+'"'+(at===0?' disabled':'')+'>Up</button><button class="mini" data-action="down" data-id="'+n.id+'"'+(at===max-1?' disabled':'')+'>Down</button><button class="mini" data-action="hide" data-id="'+n.id+'">'+(n.hidden?'Show':'Hide')+'</button><button class="mini danger" data-action="delete" data-id="'+n.id+'">Remove</button></div>';
}
function sectionHTML(s,index){
 const k=s.type;
 const itemCodes=s.items.map((i,j)=>{
   let extra='';
   if(k==='hero'||k==='contact')extra=field(i.id,'url','HTTPS link',i.url);
   else {
     extra=field(i.id,'body',k==='skills'?'Skills list':'Description',i.body,true);
     if(k==='projects')extra+=field(i.id,'label','Category',i.label)+field(i.id,'tags','Technology tags, comma-separated',i.tags)+field(i.id,'detail','Project details',i.detail,true)+field(i.id,'url','HTTPS source link',i.url)+field(i.id,'demoUrl','HTTPS demo link',i.demoUrl)+'<label class="checkrow"><input type="checkbox" data-node="'+i.id+'" data-key="demoPrivate"'+(i.demoPrivate?' checked':'')+'> Label this demo as private</label>';
     if(k==='timeline')extra+=field(i.id,'label','Date / year',i.label);
   }
   return '<div class="editing item" data-block="'+i.id+'" data-group="'+s.id+'">'+controls(i,k==='hero'||k==='contact'?'link':'card',j,s.items.length)+'<div class="fields">'+field(i.id,'title','Title',i.title)+extra+'</div></div>';
 }).join('');
 return '<section class="editing" data-block="'+s.id+'" data-group="sections">'+controls(s,typeNames[k]+' section',index,draft.sections.length)+'<div class="fields">'+field(s.id,'title',k==='hero'?'Name':'Section title',s.title)+field(s.id,'kicker','Eyebrow',s.kicker)+field(s.id,'body',k==='hero'?'Headline':'Introduction',s.body,true)+(['hero','text'].includes(k)?field(s.id,'note',k==='hero'?'Short bio':'Section text',s.note,true):'')+'</div>'+
 (k!=='text'?'<div class="editor-items">'+itemCodes+'<button class="mini" data-action="additem" data-id="'+s.id+'"'+(s.items.length>=30?' disabled':'')+'>Add '+(['hero','contact'].includes(k)?'link':'card')+'</button></div>':'')+'</section>';
}
function drawEditor(focusId,focusAction){
 brand(draft);
 $('#editor-blocks').innerHTML=draft.sections.map(sectionHTML).join('');
 if(focusId&&focusAction){
   const matching=Array.from(main.querySelectorAll('[data-action]')).find(x=>x.dataset.id===focusId&&x.dataset.action===focusAction&&!x.disabled);
   const alternative=Array.from(main.querySelectorAll('[data-handle]')).find(x=>x.dataset.handle===focusId);
   (matching||alternative)?.focus({preventScroll:true});
 }
}
function find(id){
 for(const s of draft.sections){
   if(s.id===id)return [s,draft.sections];
   const i=s.items.find(i=>i.id===id);if(i)return [i,s.items];
 }
 return [];
}
function reorder(source,target){
 const [n,a]=find(source), [other,b]=find(target);
 if(!n||!other||a!==b||source===target)return;
 const index=a.indexOf(other);
 a.splice(a.indexOf(n),1);a.splice(index,0,n);changed();drawEditor(source,'down');
}
function clearDrag(){
 moveInfo?.block.classList.remove('moving');moveInfo?.target?.classList.remove('drop');moveInfo=null;
}
function editorEvents(){
 main.addEventListener('input',e=>{
   if(saving)return;
   const el=e.target;
   if(el.id==='theme'){draft.theme=el.value;changed();return;}
   if(el.dataset.node){const [n]=find(el.dataset.node);if(n){n[el.dataset.key]=el.type==='checkbox'?el.checked:el.value;changed();}}
 });
 main.addEventListener('click',async e=>{
   const b=e.target.closest('button');if(!b||saving)return;
   const {action,id}=b.dataset;if(!action)return;
   const [n,arr]=id?find(id):[];
   if(action==='save'){
     saving=true;b.disabled=true;stateLabel('Saving…');
     const form=$('#edit-form');form.inert=true;
     try{
       const r=await api('/api/editor',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({portfolio:draft,revision})});
       draft=r.portfolio;revision=r.revision;dirty=false;drawEditor();stateLabel('Saved to your site');
     }catch(err){stateLabel(err.message)}
     finally{saving=false;b.disabled=false;form.inert=false;}
     return;
   }
   if(action==='addsection'){
     if(draft.sections.length>=16){stateLabel('Maximum 16 sections.');return}
     const type=$('#block-type').value;
     const id=createId();draft.sections.push({id,type,title:'New '+typeNames[type].toLowerCase(),kicker:'',body:'',note:'',items:[]});
     changed();drawEditor(id,'down');document.getElementById('studio-end').scrollIntoView({block:'nearest'});return;
   }
   if(!n)return;
   if(action==='additem'){const next=createId();n.items.push({id:next,title:['hero','contact'].includes(n.type)?'New link':'New card'});changed();drawEditor(next,'down');return;}
   if(action==='hide'){n.hidden=!n.hidden;changed();drawEditor(id,action);return;}
   if(action==='delete'){
     if(arr===draft.sections&&arr.length===1){stateLabel('Keep at least one section.');return;}
     if(!confirm('Remove “'+n.title+'” from the draft?'))return;
     arr.splice(arr.indexOf(n),1);changed();drawEditor();return;
   }
   if(action==='up'||action==='down'){const step=action==='up'?-1:1;const j=arr.indexOf(n)+step;if(j>=0&&j<arr.length){const other=arr[j];arr[j]=n;arr[j-step]=other;changed();drawEditor(id,action);}}
 });
 main.addEventListener('pointerdown',e=>{
   const h=e.target.closest('[data-handle]');if(!h||!e.isPrimary||e.button!==0||saving)return;
   const block=h.closest('[data-block]');
   moveInfo={h,block,group:block.dataset.group,x:e.clientX,y:e.clientY,moved:false};
   h.setPointerCapture(e.pointerId);
 });
 main.addEventListener('pointermove',e=>{
   if(!moveInfo)return;const m=moveInfo;
   if(!m.moved&&Math.hypot(e.clientX-m.x,e.clientY-m.y)<5)return;
   m.moved=true;m.block.classList.add('moving');
   let t=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-block]');
   while(t&&t.dataset.group!==m.group)t=t.parentElement.closest('[data-block]');
   if(t===m.block)t=null;
   if(m.target!==t){m.target?.classList.remove('drop');t?.classList.add('drop');m.target=t;}
   if(e.clientY>window.innerHeight-54) window.scrollBy(0,16);
   if(e.clientY<92) window.scrollBy(0,-16);
 });
 main.addEventListener('pointerup',()=>{
   if(!moveInfo)return;const {block,target,moved}=moveInfo;
   clearDrag();if(moved&&target)reorder(block.dataset.block,target.dataset.block);
 });
 main.addEventListener('pointercancel',clearDrag);
 window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
}
async function editorPage(session){
 studio.textContent='View portfolio';studio.href='/';
 const header='<div class="studio"><p class="kicker">PRIVATE OWNER AREA</p><h1>Portfolio studio</h1>';
 if(!session.owner){
   main.innerHTML=header+'<div class="authbox"><p>'+ (session.signedIn?'This ChatGPT account is not the portfolio owner. Sign out to switch accounts.':'Sign in with your owner ChatGPT account to edit. Visitor accounts cannot save changes.')+'</p><div class="actions"><a class="primary" target="_top" href="'+(session.signedIn?'/signout-with-chatgpt?return_to=%2Fedit':'/signin-with-chatgpt?return_to=%2Fedit')+'">'+(session.signedIn?'Sign out':'Sign in with ChatGPT')+'</a><a class="secondary" href="/">View portfolio</a></div></div></div>';return;
 }
 const r=await api('/api/editor');draft=r.portfolio;revision=r.revision;
 main.innerHTML=header+'<p class="muted">Edit the fields below. Drag the handle to reorder sections or cards, or use Up and Down. Hide an item to keep it in your editor without showing it to visitors.</p><div class="studio-toolbar"><button class="primary" data-action="save">Save changes</button><a class="secondary" href="/" target="_blank" rel="noopener">Open saved view</a><span id="editor-status" role="status">Ready to edit</span></div><div id="edit-form"><label class="themepick">Accent <select id="theme"><option value="cobalt">Cobalt</option><option value="olive">Olive</option><option value="blue">Blue</option><option value="coral">Coral</option></select></label><div id="editor-blocks"></div><div class="adder" id="studio-end"><label>Section type <select id="block-type">'+Object.entries(typeNames).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select></label><button class="secondary" data-action="addsection">Add section</button></div></div><p class="draftnote">Edits are private drafts until you press Save changes. Access to the site is controlled separately in its sharing settings.</p></div>';
 $('#theme').value=draft.theme==='lime'?'cobalt':draft.theme;drawEditor();editorEvents();
}
function resumePage(p){
 brand(p);
 studio.textContent='Portfolio';studio.href='/';
 const hero=p.sections.find(s=>s.type==='hero');
 const name=hero?.title||'Jayaram Buddepu';
 const sectionIds=['about','work','tools','credentials'];
 main.innerHTML='<article class="resume"><div class="resume-actions"><a class="secondary" href="/">Back to portfolio</a><button class="primary" id="print-cv">Print / Save PDF</button></div><header><p class="kicker">RÉSUMÉ / SOFTWARE ENGINEERING</p><h1>'+html(name)+'</h1><p>Hyderabad, India</p><div class="actions">'+(hero?.items||[]).map(link).join('')+'</div></header>'+sectionIds.map(id=>{
    const s=p.sections.find(x=>x.id===id);if(!s)return '';
    const labels={about:'Education & hackathons',work:'Selected projects',tools:'Technical skills',credentials:'Certifications'};
    const items=id==='work'?s.items.filter(i=>['aero','segments','village','phish','orbit','gateway'].includes(i.id)):s.items;
    return '<section class="resume-block"><h2>'+labels[id]+'</h2>'+items.map(i=>'<div class="resume-entry"><h3>'+html(i.title)+'</h3>'+txt(id==='work'?i.tags:i.label,'resume-meta')+txt(i.body)+'</div>').join('')+'</section>';
 }).join('')+'</article>';
 $('#print-cv').addEventListener('click',()=>window.print());
}
async function boot(){
 try {
  if(location.pathname==='/edit'){await editorPage(await api('/api/session'));return;}
  if(location.pathname==='/resume'){resumePage((await api('/api/portfolio')).portfolio);return;}
  portfolioPage((await api('/api/portfolio')).portfolio);
  api('/api/session').then(s=>{if(s.owner)studio.textContent='Owner studio';}).catch(()=>{});
 } catch(e){main.innerHTML='<div class="error"><p>'+html(e.message)+'</p><p><a class="secondary" href="/">Back to portfolio</a></p></div>';}
}
boot();
