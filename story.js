if(fxOff('sky'))document.documentElement.classList.add('no-sky');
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
/* featured project, two cards, then the archive folder */
const work=(p,big)=>`<article class="work card${big?' feat':''}" data-open="project/${p.id}">${TAPE}${big?TAPE:''}${pic(p.img,p.title+' website')}<div>${big?'<p class="kicker">Featured project</p>':''}<h3>${p.title}</h3><p class="meta">${meta(p)}</p><p>${p.text}</p><div class="foot">${p.stat?`<p class="stat"><b>${p.stat[0]}</b>${p.stat[1]}</p>`:''}<button class="btn">View project →</button></div></div></article>`;
const folder=rest=>`<button class="folder card" data-open="all">${TAPE}<span class="kicker">More in the archive</span><span class="files">${rest.slice(0,2).map(p=>`<span><b>${p.title}</b><small>${p.role}</small></span>`).join('')}<span class="pocket"><b>Explore work</b><small>${D.projects.length} web projects ↗</small></span></span></button>`;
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
/* positions along the route are in style.css (.place:nth-of-type) */
const PLACES=[['projects','Work','workshop'],['journey','Experience','castle'],['education','Education','school'],['trophies','Awards','tower'],['contact','Contact','land']],spot=n=>pic(n).replace(' loading="lazy"','');
$('#places').innerHTML=`<span class="paper"></span>
<svg class="way wide" viewBox="0 0 340 190" preserveAspectRatio="none" aria-hidden="true"><path d="M44 124C60 40 72 62 109 62S130 132 170 132 190 58 231 58 268 124 296 128"/></svg>
<svg class="way tall" viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true"><path d="M96 92C190 40 300 60 292 152S110 150 106 235 300 218 296 318 190 360 120 400"/></svg>`+PLACES.map(([k,t,art])=>`<a class="place ${art}" href="#${k}" data-go="${k}">${spot(art)}<b>${t}</b></a>`).join('');
$('.face').insertAdjacentHTML('beforeend',`<div class="ink a"><b>${D.projects.length}</b>web projects</div><div class="ink b"><b>3,000</b>votes</div>`);
$('#bar').innerHTML=`<button class="home" id="home" aria-label="Back to the map">${spot('book-up')}<span class="count"></span></button>`+PLACES.map(([k,t,art])=>`<a class="${art}" href="#${k}" data-go="${k}">${spot(art)}<b>${t}</b></a>`).join('')+'<button class="quick" data-open="quick"><b>Quick view</b></button>';
$('#list').innerHTML=D.projects.slice(0,3).map((p,i)=>work(p,!i)).join('')+folder(D.projects.slice(3));
const roles=D.journey.filter(j=>j.points.length),school=D.journey.filter(j=>!j.points.length);
$('#roles').innerHTML=roles.map(j=>xp(j,true)).join('');
$('#edu').innerHTML=school.map(j=>xp(j)).join('');
$('.nums').insertAdjacentHTML('beforeend',[[D.medals.length,'awards'],[D.projects.length,'web projects'],[roles.length,'roles since 2022'],[roles.filter(j=>j.when.endsWith('now')).length,'active organisations'],['3,000','votes on Malpres 2026']].map(([n,t])=>`<div><b>${n}</b>${t}</div>`).join(''));
$('#tools').innerHTML=['HTML','CSS','JavaScript','TypeScript','React','Next.js','Tailwind','C++','Java','Figma','GitHub','Spreadsheets'].map(t=>`<li>${t}</li>`).join('');
$('#medals').innerHTML=D.medals.map((m,i)=>row(`data-open="trophy/${i}"`,m.name,`${m.rank}, ${m.year}`,m.img)).join('');
$('#mail').href='mailto:'+MAIL;$('#mail').textContent=MAIL;$('#social').innerHTML=links;$('[data-links]').outerHTML=links;$('#prints').innerHTML=D.projects.slice(0,4).map(print).join('')+'<p class="hint" aria-hidden="true">psst, you can<br>drag these!</p>';$('[data-cv]').outerHTML=cv;

/* one dialog, driven by history so the phone's Back button closes it */
const dlg=$('#dlg'),HOME=location.pathname+location.search;
function view(v){
  const [kind,id]=v.split('/');
  if(kind==='quick')return `<div class="qv">
<div class="qv-me">${pic('me','Janu Pasha','me')}<div><h2>Janu Pasha</h2><p>Front-end developer &amp; project manager. Computer Science '25 at UGM, Yogyakarta.</p><p class="qv-stats"><span><b>${D.projects.length}</b>web projects</span><span><b>${D.medals.length}</b>awards</span><span><b>3,000</b>votes on Malpres</span></p></div></div>
<div class="qv-prints">${D.projects.slice(0,3).map(print).join('')}</div>
<div class="qv-cols"><div><h3>Doing now</h3><ul>${roles.filter(j=>j.when.endsWith('now')).map(j=>`<li><b>${j.org}</b> ${j.role}</li>`).join('')}</ul></div><div><h3>Builds with</h3><p class="tags">${['HTML','CSS','JavaScript','TypeScript','React','Next.js','Tailwind','Figma'].map(t=>`<span>${t}</span>`).join('')}</p></div></div>
<div class="qv-act"><a class="btn main" href="mailto:${MAIL}">Email me</a><button class="btn" data-open="cv">Read CV</button><button class="btn" data-open="all">All projects</button><div class="stamps">${links}</div></div>
</div>`;
  if(kind==='letter')return `<h2>Write to me</h2><p>Have a website to build, or a team that needs a front-end developer? Pick whichever is easiest for you.</p><div class="stack">${reach}</div>`;
  if(kind==='all')return `<h2>All projects</h2><div class="stack">${D.projects.map(project).join('')}</div>`;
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
  else{history.replaceState(null,'','#projects');render();go('projects')}
}
function go(id){id==='cover'?scrollTo(0,0):$('#'+id).scrollIntoView()}
/* run something with the dialog closed; url is what the address bar should say afterwards */
function leave(url,then){
  if(!dlg.open)return then();
  const d=history.state?.d;
  if(d){addEventListener('popstate',()=>setTimeout(then),{once:true});history.go(-d)}else{history.replaceState(null,'',url);render();then()}
}
/* back to the cover, with the keyboard on the first place of the map once the closing book uncovers it */
window.toMap=()=>{store('seen',null);leave(HOME,()=>{
  history.replaceState(null,'',HOME);scrollTo(0,0);
  const first=$('.place');let n=0;
  (function wait(){if(scrollY<2&&getComputedStyle(first).visibility==='visible'&&(still||first.getBoundingClientRect().height>40&&n>20))first.focus({preventScroll:true});else if(n++<120)requestAnimationFrame(wait)})();
})};
$('#home').onclick=()=>toMap();
addEventListener('popstate',render);
dlg.addEventListener('cancel',e=>{e.preventDefault();close()});
$('#close').onclick=close;
let hush;
function toast(m){const t=$('#toast');(dlg.open?dlg:document.body).append(t);t.textContent=m;t.classList.add('on');clearTimeout(hush);hush=setTimeout(()=>t.classList.remove('on'),2200)}
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-open],[data-go],[data-copy],[data-soon]');if(!el)return;
  if('soon' in el.dataset)return toast(el.dataset.soon+' is coming soon');
  if('copy' in el.dataset){try{await navigator.clipboard.writeText(MAIL);el.textContent='Copied'}catch{el.textContent=MAIL}return}
  e.preventDefault();
  if(el.dataset.open)return open(el.dataset.open);
  const id=el.dataset.go,url=id==='cover'?HOME:'#'+id;
  store('seen',id==='cover'?null:1);
  leave(url,()=>{
    if(id==='cover')go(id);
    else if(!window.openBook){go(id);dispatchEvent(new CustomEvent('scene:arrive',{detail:id}))}
    else if(el.closest('.cover'))openBook(id);else flip(id);
    history.replaceState(null,'',url);
  });
});
/* the menu marks the section a third down the screen, the last one at the very end. A ride or flip marks its own target */
let due=0;
function mark(){
  due=0;if(busy())return;
  const y=innerHeight*.33,all=$$('main>section'),end=scrollY>=document.documentElement.scrollHeight-innerHeight-2;
  const s=end?all.at(-1):all.find(s=>{const r=s.getBoundingClientRect();return r.top<=y&&r.bottom>y});if(s)light(s.id);
}
const ask=()=>{due||=requestAnimationFrame(mark)};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);ask();
if(!window.openBook)new IntersectionObserver(([e])=>$('nav').classList.toggle('hide',e.intersectionRatio>.5),{threshold:[0,.5,.6]}).observe($('#cover'));
/* shared links open straight away; a second visit skips the cover */
const h=location.hash.slice(1);
if(view(h)){history.replaceState({v:h,d:0},'');render()}
else if(!h&&store('seen'))go('projects');
