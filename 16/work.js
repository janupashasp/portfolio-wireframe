/* work.html: the filter tabs and the list of projects. ?kind=web-apps in the address keeps the choice */
pageMenu('projects');
(()=>{
const slug=k=>k.toLowerCase().replace(/\W+/g,'-'),TABS=[['','All'],...KINDS.map(k=>[slug(k),k])];
/* real size of the screenshots, so nothing moves while they load. A new picture works without a line here */
const SIZE={'p-malpres':[900,640],'p-joints':[900,563],'p-oti':[900,507],'p-wallawe':[900,508],'p-omahfe':[900,402],'p-porto':[900,480]};
/* a project without a picture shows a note with what is being made (words from its text in data.js) */
const NOTE={shop:['seasonal theme','product catalogue','product illustrations']};
const wanted=()=>{const k=new URLSearchParams(location.search).get('kind');return TABS.some(t=>t[0]===k)?k:''};

const picture=(p,big)=>p.img?`<button class="photo" data-open="project/${p.id}">${big?TAPE:''}<img src="${A+p.img}.webp" alt="Screenshot of ${p.title}"${SIZE[p.img]?` width="${SIZE[p.img][0]}" height="${SIZE[p.img][1]}"`:''}></button>`
  :`<div class="note">${TAPE}<b>${STATUS[p.id]}</b>${NOTE[p.id]?`<ul>${NOTE[p.id].map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div>`;
const actions=(p,main,other)=>`<p class="acts">${p.url?`<a class="${main}" href="${p.url}" target="_blank" rel="noopener">${p.url.includes('github.com')?'View code':'Visit website'}<span class="sr">: ${p.title}, opens in a new tab</span></a>`:''}<button class="${other}" data-open="project/${p.id}">${p.story?'Read the story':'Details'}<span class="sr">: ${p.title}</span></button></p>`;
const featured=p=>`<article class="feat">${picture(p,true)}<div><p class="kicker">${kindOf(p)} · ${p.year}</p><h2>${p.title}</h2><p>${p.text}</p>${p.stat?`<p class="stat"><b>${p.stat[0]}</b> ${p.stat[1]}</p>`:''}<dl><div><dt>Role</dt><dd>${p.role}</dd></div><div><dt>Status</dt><dd>${STATUS[p.id]}</dd></div></dl>${actions(p,'btn main','btn')}</div></article>`;
const item=p=>`<article class="item" data-in>${picture(p)}<h3>${p.title}</h3><p class="meta">${meta(p)}</p><p class="text">${p.text}</p>${actions(p,'link','link')}</article>`;

let now;
function show(kind){
  now=kind;
  const all=D.projects,some=all.filter(p=>!kind||slug(kindOf(p))===kind),[first,...rest]=some,s=$('.s-page');
  $$('#tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===kind));
  $('#count').textContent=kind?`${some.length} of ${all.length} projects`:`${all.length} projects`;
  /* a shorter list must not pull the page up under the reader */
  s.style.minHeight=scrollY?scrollY+innerHeight-s.getBoundingClientRect().top-scrollY+'px':'';
  $('#list').innerHTML=first?featured(first)+(rest.length?`<h2 class="sr">More projects</h2><div class="items">${rest.map(item).join('')}</div>`:''):'';
}
$('#tabs').innerHTML=TABS.map(([k,t])=>`<button data-kind="${k}"><span>${t}</span></button>`).join('');
$('#tabs').onclick=e=>{
  const b=e.target.closest('button');if(!b||b.dataset.kind===now)return;
  show(b.dataset.kind);
  const u=new URL(location.href);u.hash='';now?u.searchParams.set('kind',now):u.searchParams.delete('kind');
  try{history.replaceState(history.state,'',u)}catch{/* some browsers refuse this on file:// */}
  if(!still)$('#list').animate({opacity:[.35,1]},{duration:200,easing:'ease-out'});
};
show(wanted());
/* Forward to a dialog that was opened under another tab */
addEventListener('popstate',()=>{if(wanted()!==now)show(wanted())});
})();
