/* shared by every page: index.html, work.html, experience.html. Load after data.js.
   $ $$ D            select one, select all, DATA
   pic(name,alt)     <img> from assets/name.webp      meta(p)  "role · year · status" of a project
   KINDS, kindOf(p)  project groups for the filter    roles, school  D.journey split in jobs and schools
   cv links reach    ready-made HTML: Download CV, the four stamps, Email + Copy + CV + stamps
   data-open="project/<id> | trophy/<index> | letter | quick | cv"  opens the dialog on any page (Back closes it); #project/<id> in the address too
   data-copy, data-soon="Label"   copy the email, "coming soon" message
   fxOff(name) still pastCover() busy() store(k,v) light(id) copyOf(section)   see below
   events on window: scene:arrive {detail: section id}, pages:change {detail: {seen,total}} */
window.fxOff=n=>(new URLSearchParams(location.search).get('off')||'').split(',').includes(n);
window.still=matchMedia('(prefers-reduced-motion: reduce)').matches||!window.gsap;
window.pastCover=()=>scrollY>=document.querySelector('.cover').offsetHeight/2;
window.busy=()=>false;
window.store=(k,v)=>{k='16-'+k;try{return v===undefined?sessionStorage.getItem(k):v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch{return null}};
window.light=id=>document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.dataset.go===id));
window.copyOf=s=>{
  const c=s.cloneNode(true);[c,...c.querySelectorAll('[id]')].forEach(e=>e.removeAttribute('id'));
  c.querySelectorAll('img').forEach(i=>{i.loading='eager'});return c;
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],D=DATA,MAIL='janupashashandyputra@gmail.com';
const A='assets/',pic=(n,alt='',cls='')=>`<img class="${cls}" src="${A+n}.webp" alt="${alt}" loading="lazy" decoding="async">`;
/* the strip of tape on every paper card */
const TAPE='<i class="tape" aria-hidden="true"></i>';
const row=(o,title,sub,thumb)=>`<button class="row card" ${o}>${TAPE}${thumb?pic(thumb):'<span class="soon">soon</span>'}<span><b>${title}</b><small>${sub}</small></span></button>`;
const STATUS={malpres:'Live',joints:'Live',oti:'Live',wallawe:'Live',omahfe:'Done',porto:'Done',shop:'In progress'};
/* same order everywhere: role, date, status */
const meta=p=>`${p.role} · ${p.year} · ${STATUS[p.id]}`;
const project=p=>row(`data-open="project/${p.id}"`,p.title,meta(p),p.img);
/* a printed screenshot with its name on the white border */
const print=p=>`<button class="print" data-open="project/${p.id}">${pic(p.img)}<b>${p.title}</b></button>`;
/* PLACEHOLDERS: put the real address here and the button works. Empty = shows "coming soon". */
const LINKS={cv:'',linkedin:'',whatsapp:'',github:'https://github.com/janupashasp',instagram:'https://instagram.com/janupashasp'};
const out=(k,cls,label,inner)=>LINKS[k]?`<a class="${cls}" href="${LINKS[k]}" target="_blank" rel="noopener" aria-label="${label}">${inner}</a>`:`<button class="${cls}" data-soon="${label}" aria-label="${label}, coming soon">${inner}</button>`;
const cv=out('cv','cvtag','Download CV','<span><i>Download </i>CV</span><span aria-hidden="true">↓</span>');
const links=[['github','GitHub'],['instagram','Instagram'],['linkedin','LinkedIn'],['whatsapp','WhatsApp']].map(([k,t])=>out(k,'stamp',t,`<img src="assets/i-${k}.svg" alt="" width="22" height="22">`)).join('');
const reach=`<a class="btn main" href="mailto:${MAIL}">Email me</a><button class="btn" data-copy>Copy email</button>${cv}<div class="stamps">${links}</div>`;
/* LinkedIn-style entry: logo, role, organisation, period, what I did, skills */
const xp=(j,full)=>{const school=!j.points.length,title=school?j.org:j.role,sub=school?j.role:j.org,
  mark=j.logo?pic(j.logo,'','mark'):`<span class="mark" aria-hidden="true">${j.short}</span>`;
  return `<article class="xp card">${TAPE}${mark}<div><h3>${title}</h3><p class="org">${sub}</p><p class="meta">${j.when} · Yogyakarta</p>${j.points.length?`<ul>${j.points.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${j.tags?`<p class="tags">${j.tags.map(t=>`<span>${t}</span>`).join('')}</p>`:''}</div>${full===true&&j.photos?`<div class="snaps">${j.photos.map(n=>`<figure class="print">${pic(n,j.org+' activity')}<figcaption>${j.org}</figcaption></figure>`).join('')}</div>`:''}</article>`};
const LAND=!!$('#cover');
const KINDS=['Events & programmes','Web apps','Practice & personal'];
const kindOf=p=>KINDS[{malpres:0,joints:0,oti:0,wallawe:1,shop:1,omahfe:2,porto:2}[p.id]];
const roles=D.journey.filter(j=>j.points.length),school=D.journey.filter(j=>!j.points.length);
/* the menu of the two full pages; active is 'projects' or 'journey' */
function pageMenu(active){
  $('#bar').innerHTML=[['projects','Work','work.html'],['journey','Experience','experience.html'],['education','Education','index.html#education'],['trophies','Awards','index.html#trophies'],['contact','Contact','index.html#contact']]
    .map(([k,t,to])=>`<a href="${to}"${k===active?' class="on" aria-current="page"':''}><b>${t}</b></a>`).join('')+'<button class="quick" data-open="quick"><b>Quick view</b></button>';
}
/* one dialog, driven by history so the phone's Back button closes it */
const dlg=$('#dlg'),HOME=location.pathname+location.search;
function view(v){
  const [kind,id]=v.split('/');
  if(kind==='quick')return `<div class="qv">
<div class="qv-me">${pic('me','Janu Pasha','me')}<div><h2>Janu Pasha</h2><p>Front-end developer &amp; project manager. Computer Science '25 at UGM, Yogyakarta.</p><p class="qv-stats"><span><b>${D.projects.length}</b>web projects</span><span><b>${D.medals.length}</b>awards</span><span><b>3,000</b>votes on Malpres</span></p></div></div>
<div class="qv-prints">${D.projects.slice(0,3).map(print).join('')}</div>
<div class="qv-cols"><div><h3>Doing now</h3><ul>${roles.filter(j=>j.when.endsWith('now')).map(j=>`<li><b>${j.org}</b> ${j.role}</li>`).join('')}</ul></div><div><h3>Builds with</h3><p class="tags">${['HTML','CSS','JavaScript','TypeScript','React','Next.js','Tailwind','Figma'].map(t=>`<span>${t}</span>`).join('')}</p></div></div>
<div class="qv-act"><a class="btn main" href="mailto:${MAIL}">Email me</a><button class="btn" data-open="cv">Read CV</button><a class="btn" href="work.html">All projects</a><div class="stamps">${links}</div></div>
</div>`;
  if(kind==='letter')return `<h2>Write to me</h2><p>Have a website to build, or a team that needs a front-end developer? Pick whichever is easiest for you.</p><div class="stack">${reach}</div>`;
  if(kind==='cv')return `<h2>CV</h2><p><b>Janu Pasha Shandy Putra</b>, Yogyakarta</p><div class="route">${D.journey.map(j=>xp(j)).join('')}</div><h3>Achievements</h3><ul>${D.medals.map(m=>`<li>${m.rank}, ${m.name} (${m.year})</li>`).join('')}</ul><div class="stack">${reach}</div>`;
  /* a project without a story in data.js simply shows less; add story:{'The problem':...} there and the parts appear */
  if(kind==='project'){const i=D.projects.findIndex(q=>q.id===id),p=D.projects[i];if(!p)return;const next=D.projects[(i+1)%D.projects.length],part=t=>p.story?.[t]?`<h3>${t}</h3><p>${p.story[t]}</p>`:'';
    return `<h2>${p.title}</h2><p class="meta">${meta(p)}</p>${p.img?pic(p.img,p.title+' website','shot'):'<p class="todo">Screenshots coming soon.</p>'}<h3>In short</h3><p>${p.text}</p>${p.url?`<a class="btn main" href="${p.url}" target="_blank" rel="noopener">${p.url.includes('github')?'View code':'Visit website'}</a>`:''}${['The problem','What I did','Result','What I learned'].map(part).join('')}<button class="btn" data-open="project/${next.id}">Next: ${next.title}</button>`;}
  if(kind==='trophy'){const m=D.medals[id];return m&&`<h2>${m.name}</h2>${pic(m.img,m.name+' certificate','shot')}<p class="meta">${m.rank}, ${m.year}</p><p>${m.text}</p>`;}
}
function render(){
  const v=history.state?.v, h=v&&view(v);
  if(h){dlg.dataset.kind=v.split('/')[0];$('#body').innerHTML=h;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}else{if(dlg.open)dlg.close();if(under){history.replaceState(history.state,'',under);under=''}
    // the browser puts its scroll back just after this event, so hand control back a moment later
    setTimeout(()=>{if(!dlg.open)history.scrollRestoration='auto'},150)}
}
// the page does not move under a dialog. Going back to an address with #section would scroll there, so that part is taken off meanwhile
let under='';
const open=v=>{
  if(!dlg.open&&location.hash){under=location.hash;history.replaceState(history.state,'',HOME)}
  history.scrollRestoration='manual';history.pushState({v,d:(history.state?.d||0)+1},'','#'+v);render();
};
// close every layer at once; a shared link has nothing behind it, so land on the section instead
function close(){
  const d=history.state?.d;
  if(d)history.go(-d);
  else{history.replaceState(null,'',LAND?'#projects':HOME);render();LAND&&go('projects')}
}
/* run something with the dialog closed; url is what the address bar should say afterwards */
function leave(url,then){
  if(!dlg.open)return then();
  const d=history.state?.d;
  if(d){addEventListener('popstate',()=>setTimeout(then),{once:true});history.go(-d)}else{history.replaceState(null,'',url);render();then()}
}
addEventListener('popstate',render);
dlg.addEventListener('cancel',e=>{e.preventDefault();close()});
$('#close').onclick=close;
let hush;
function toast(m){const t=$('#toast');(dlg.open?dlg:document.body).append(t);t.textContent=m;t.classList.add('on');clearTimeout(hush);hush=setTimeout(()=>t.classList.remove('on'),2200)}
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-open],[data-go],[data-copy],[data-soon]');if(!el)return;
  if('soon' in el.dataset)return toast(el.dataset.soon+' is coming soon');
  if('copy' in el.dataset){try{await navigator.clipboard.writeText(MAIL);el.textContent='Copied'}catch{el.textContent=MAIL}return}
  if(el.dataset.go&&!LAND)return;
  e.preventDefault();
  if(el.dataset.open)return open(el.dataset.open);
  window.goTo?.(el);
});
/* a shared link to a project opens it straight away */
function openAddress(){const h=location.hash.slice(1);if(!view(h))return false;history.replaceState({v:h,d:0},'');render();return true}
if(!LAND)openAddress();
