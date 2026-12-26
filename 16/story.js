/* positions along the route are in style.css (.place:nth-of-type) */
const PLACES=[['projects','Work','workshop'],['journey','Experience','castle'],['education','Education','school'],['trophies','Awards','tower'],['contact','Contact','land']],spot=n=>pic(n).replace(' loading="lazy"','');
$('#places').innerHTML=`<span class="paper"></span>
<svg class="way wide" viewBox="0 0 340 190" preserveAspectRatio="none" aria-hidden="true"><path d="M44 124C60 40 72 62 109 62S130 132 170 132 190 58 231 58 268 124 296 128"/></svg>
<svg class="way tall" viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true"><path d="M96 92C190 40 300 60 292 152S110 150 106 235 300 218 296 318 190 360 120 400"/></svg>`+PLACES.map(([k,t,art])=>`<a class="place ${art}" href="#${k}" data-go="${k}">${spot(art)}<b>${t}</b></a>`).join('');
$('.face').insertAdjacentHTML('beforeend',`<div class="ink a"><b>${D.projects.length}</b>web projects</div><div class="ink b"><b>3,000</b>votes</div>`);
$('#bar').innerHTML=`<button class="home" id="home" aria-label="Back to the map">${spot('book-up')}<span class="count"></span></button>`+PLACES.map(([k,t,art])=>`<a class="${art}" href="#${k}" data-go="${k}"><b>${t}</b></a>`).join('')+'<button class="quick" data-open="quick"><b>Quick view</b></button>';
/* work: one big print, two smaller ones; everything else is on work.html */
const shotOf=p=>`<button class="photo" data-open="project/${p.id}" tabindex="-1" aria-hidden="true">${pic(p.img)}</button>`;
$('#list').innerHTML=D.projects.slice(0,3).map((p,i)=>`<article class="job${i?'':' feat'}" data-in>${shotOf(p)}<div><h3>${p.title}</h3><p class="meta">${meta(p)}</p><p>${p.text}</p>${p.stat?`<p class="stat"><b>${p.stat[0]}</b> ${p.stat[1]}</p>`:''}<button class="read" data-open="project/${p.id}">${p.story?'Read the story':'See details'}<span class="sr"> of ${p.title}</span></button></div></article>`).join('');
$('#allwork').textContent=`Explore all ${D.projects.length} projects →`;
/* experience: the three current roles; the rest is on experience.html */
$('#roles').innerHTML=roles.filter(j=>j.when.endsWith('now')).slice(0,3).map(j=>`<article class="entry" data-in><div><p class="when">${j.when}</p><h3>${j.role}</h3><p class="org">${j.org}</p><ul>${j.points.slice(0,2).map(x=>`<li>${x}</li>`).join('')}</ul></div>${j.photos?`<div class="snap">${j.photos.map(n=>`<figure class="photo">${pic(n,j.org+' activity')}</figure>`).join('')}</div>`:j.logo?pic(j.logo,'','logo'):''}</article>`).join('');
$('#allroles').textContent=`See all ${roles.length} roles →`;
$('#edu').innerHTML=school.map(j=>`<article class="idcard" data-in><p class="top">Student card</p><span class="crest" aria-hidden="true">${j.short}</span><h3>${j.org}</h3><p>${j.role}</p><p>${j.when}</p></article>`).join('');
$('#medals').innerHTML=D.medals.map((m,i)=>`<button class="photo cert" data-open="trophy/${i}" data-in>${pic(m.img,'Certificate')}<b>${m.name}</b><small>${m.rank}, ${m.year}</small></button>`).join('');
$('.nums').insertAdjacentHTML('beforeend',[[D.medals.length,'awards'],[D.projects.length,'web projects'],[roles.length,'roles since 2022'],['3,000','votes on Malpres 2026']].map(([n,t])=>`<p><b>${n}</b>${t}</p>`).join(''));
$('#tools').innerHTML=['HTML','CSS','JavaScript','TypeScript','React','Next.js','Tailwind','C++','Java','Figma','GitHub','Spreadsheets'].map(t=>`<li>${t}</li>`).join('');
$('#mail').href='mailto:'+MAIL;$('#mail').textContent=MAIL;$('#social').innerHTML=links;$('[data-links]').outerHTML=links;$('#prints').innerHTML=D.projects.slice(0,4).map(print).join('')+'<p class="hint" aria-hidden="true">psst, you can<br>drag these!</p>';$('[data-cv]').outerHTML=cv;

function go(id){id==='cover'?scrollTo(0,0):$('#'+id).scrollIntoView()}
/* back to the cover, with the keyboard on the first place of the map once the closing book uncovers it */
window.toMap=()=>{store('seen',null);leave(HOME,()=>{
  history.replaceState(null,'',HOME);scrollTo(0,0);
  const first=$('.place');let n=0;
  (function wait(){if(scrollY<2&&getComputedStyle(first).visibility==='visible'&&(still||first.getBoundingClientRect().height>40&&n>20))first.focus({preventScroll:true});else if(n++<120)requestAnimationFrame(wait)})();
})};
$('#home').onclick=()=>toMap();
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
/* menu, map and buttons that go to a section */
window.goTo=el=>{
  const id=el.dataset.go,url=id==='cover'?HOME:'#'+id;
  store('seen',id==='cover'?null:1);
  leave(url,()=>{
    if(id==='cover')go(id);
    else if(!window.openBook){go(id);dispatchEvent(new CustomEvent('scene:arrive',{detail:id}))}
    else if(el.closest('.cover'))openBook(id);else flip(id);
    history.replaceState(null,'',url);
  });
};
/* a second visit skips the cover */
if(!openAddress()&&!location.hash&&store('seen'))go('projects');
