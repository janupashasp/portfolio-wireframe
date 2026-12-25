const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],D=DATA,MAIL='janupashashandyputra@gmail.com';
const A='assets/',pic=(n,alt='',cls='')=>`<img class="${cls}" src="${A+n}.webp" alt="${alt}" loading="lazy" decoding="async">`;
const row=(o,title,sub,thumb)=>`<button class="row" ${o}>${thumb?pic(thumb):'<span class="soon">soon</span>'}<span><b>${title}</b><small>${sub}</small></span></button>`;
const STATUS={malpres:'Live',joints:'Live',oti:'Live',wallawe:'Live',omahfe:'Done',porto:'Done',shop:'In progress'};
const project=p=>row(`data-open="project/${p.id}"`,p.title,`${p.role} · ${STATUS[p.id]}`,p.img);
/* featured project, two cards, then the archive folder */
const work=(p,big)=>`<article class="work${big?' feat':''}" data-open="project/${p.id}">${pic(p.img,p.title+' website')}<div>${big?'<p class="kicker">Featured project</p>':''}<h3>${p.title}</h3><p class="tags">${p.role.split(', ').map(t=>`<span>${t}</span>`).join('')}<span>${STATUS[p.id]}</span><em>${p.year}</em></p><p>${p.text}</p><div class="foot">${p.stat?`<p class="stat"><b>${p.stat[0]}</b>${p.stat[1]}</p>`:''}<button class="btn">View project →</button></div></div></article>`;
const folder=rest=>`<button class="folder" data-open="all"><span class="kicker">More in the archive</span><span class="files">${rest.slice(0,2).map(p=>`<span><b>${p.title}</b><small>${p.role}</small></span>`).join('')}<span class="pocket"><b>Explore work</b><small>${D.projects.length} web projects ↗</small></span></span></button>`;
const reach=`<a class="btn main" href="mailto:${MAIL}">Email me</a><button class="btn" data-copy>Copy email</button><a class="btn" href="https://github.com/janupashasp" target="_blank" rel="noopener">GitHub</a><a class="btn" href="https://instagram.com/janupashasp" target="_blank" rel="noopener">Instagram</a>`;
/* LinkedIn-style entry: logo, role, organisation, period, what I did, skills */
const xp=(j,full)=>{const school=!j.points.length,title=school?j.org:j.role,sub=school?j.role:j.org,
  mark=j.logo?pic(j.logo,'','mark'):`<span class="mark" aria-hidden="true">${j.short}</span>`;
  return `<article class="xp">${mark}<div><h4>${title}</h4><p class="org">${sub}</p><p class="when">${j.when} · Yogyakarta</p>${j.points.length?`<ul>${j.points.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${j.tags?`<p class="tags">${j.tags.map(t=>`<span>${t}</span>`).join('')}</p>`:''}${full===true&&j.photos?`<div class="snaps">${j.photos.map(n=>pic(n,j.org+' activity')).join('')}</div>`:''}</div></article>`};
const PLACES=[['projects','Work','workshop'],['journey','Experience','castle'],['education','Education','school'],['trophies','Awards','tower'],['contact','Contact','land']],spot=n=>pic(n).replace(' loading="lazy"','');
$('#places').innerHTML='<span class="paper"></span>'+PLACES.map(([k,t,art])=>`<a class="place ${art}" href="#${k}" data-go="${k}">${spot(art)}<b>${t}</b></a>`).join('');
$('#bar').innerHTML=PLACES.map(([k,t,art])=>`<a class="${art}" href="#${k}" data-go="${k}">${spot(art)}<b>${t}</b></a>`).join('')+'<button data-open="quick"><b>Quick view</b></button>';
$('#list').innerHTML=D.projects.slice(0,3).map((p,i)=>work(p,!i)).join('')+folder(D.projects.slice(3));
const roles=D.journey.filter(j=>j.points.length),school=D.journey.filter(j=>!j.points.length);
$('#roles').innerHTML=roles.map(j=>xp(j,true)).join('');
$('#edu').innerHTML=school.map(j=>xp(j)).join('');
$('#nums').innerHTML=[[D.medals.length,'awards'],[D.projects.length,'web projects'],[roles.length,'roles since 2022'],[roles.filter(j=>j.when.endsWith('now')).length,'active organisations'],['3,000','votes on Malpres 2026']].map(([n,t])=>`<div><b>${n}</b>${t}</div>`).join('');
$('#tools').innerHTML=['HTML','CSS','JavaScript','TypeScript','React','Next.js','Tailwind','C++','Java','Figma','GitHub','Spreadsheets'].map(t=>`<li>${t}</li>`).join('');
$('#medals').innerHTML=D.medals.map((m,i)=>row(`data-open="trophy/${i}"`,m.name,`${m.rank}, ${m.year}`,m.img)).join('');
$('#reach').innerHTML=reach;

/* one dialog, driven by history so the phone's Back button closes it */
const dlg=$('#dlg');
function view(v){
  const [kind,id]=v.split('/');
  if(kind==='quick')return `<h2>Quick view</h2><p><b>Janu Pasha</b>, front-end developer, Computer Science at UGM.</p><h3>Top projects</h3><div class="stack">${D.projects.slice(0,3).map(project).join('')}</div><button class="btn" data-go="projects">All projects</button><button class="btn" data-open="cv">CV</button><h3>Contact</h3><div class="stack">${reach}</div>`;
  if(kind==='all')return `<h2>All projects</h2><div class="stack">${D.projects.map(project).join('')}</div>`;
  if(kind==='cv')return `<h2>CV</h2><p><b>Janu Pasha Shandy Putra</b>, Yogyakarta</p>${D.journey.map(j=>xp(j)).join('')}<h3>Achievements</h3><ul>${D.medals.map(m=>`<li>${m.rank}, ${m.name} (${m.year})</li>`).join('')}</ul><div class="stack">${reach}</div>`;
  if(kind==='project'){const i=D.projects.findIndex(q=>q.id===id),p=D.projects[i];if(!p)return;const next=D.projects[(i+1)%D.projects.length],todo=(t,q)=>`<h3>${t}</h3>`+(p.story?.[t]?`<p>${p.story[t]}</p>`:`<p class="todo">Needs your input: ${q}</p>`);
    return `<h2>${p.title}</h2><p><b>${p.role} · ${p.year} · ${STATUS[p.id]}</b></p>${p.img?pic(p.img,p.title+' website','shot'):'<p class="todo">Screenshots coming soon.</p>'}<h3>In short</h3><p>${p.text}</p>${p.url?`<a class="btn main" href="${p.url}" target="_blank" rel="noopener">${p.url.includes('github')?'View code':'Visit website'}</a>`:''}${todo('The problem','what did this site need to solve?')}${todo('What I did','which pages or features did you build, and why that way?')}${todo('Result','what happened after it shipped?')}${todo('What I learned','one or two sentences.')}<button class="btn" data-open="project/${next.id}">Next: ${next.title}</button>`;}
  if(kind==='trophy'){const m=D.medals[id];return m&&`<h2>${m.name}</h2>${pic(m.img,m.name+' certificate','shot')}<p><b>${m.rank}, ${m.year}</b></p><p>${m.text}</p>`;}
}
function render(){
  const v=history.state?.v, h=v&&view(v);
  if(h){$('#body').innerHTML=h;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}else if(dlg.open)dlg.close();
}
const open=v=>{history.pushState({v,d:(history.state?.d||0)+1},'','#'+v);render()};
// close every layer at once; a shared link has nothing behind it, so land on the section instead
function close(){
  const d=history.state?.d;
  if(d)history.go(-d);
  else{history.replaceState(null,'','#projects');render();go('projects')}
}
function go(id){id==='cover'?scrollTo(0,0):$('#'+id).scrollIntoView()}
addEventListener('popstate',render);
dlg.addEventListener('cancel',e=>{e.preventDefault();close()});
$('#close').onclick=close;
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-open],[data-go],[data-copy]');if(!el)return;
  if('copy' in el.dataset){try{await navigator.clipboard.writeText(MAIL);el.textContent='Copied'}catch{el.textContent=MAIL}return}
  e.preventDefault();
  if(el.dataset.open)return open(el.dataset.open);
  const id=el.dataset.go, jump=()=>{if(id==='projects'&&el.closest('.cover')&&window.openBook)openBook();else go(id);history.replaceState(null,'',id==='cover'?location.pathname:'#'+id)};
  if(id==='cover')sessionStorage.removeItem('seen');else sessionStorage.setItem('seen',1);
  if(dlg.open){const d=history.state?.d;if(d){addEventListener('popstate',()=>setTimeout(jump),{once:true});history.go(-d)}else{history.replaceState(null,'','#'+id);render();jump()}}else jump();
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('nav a').forEach(a=>a.classList.toggle('on',a.dataset.go===e.target.id))}),{rootMargin:'-45% 0px -50%'});
$$('section').forEach(s=>io.observe(s));
if(!window.openBook)new IntersectionObserver(([e])=>$('nav').classList.toggle('hide',e.intersectionRatio>.5),{threshold:[0,.5,.6]}).observe($('#cover'));
/* shared links open straight away; a second visit skips the cover */
const h=location.hash.slice(1);
if(view(h)){history.replaceState({v:h,d:0},'');render()}
else if(!h&&sessionStorage.getItem('seen'))go('projects');
