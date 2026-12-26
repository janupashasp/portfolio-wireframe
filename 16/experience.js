/* experience.html: everything below is filled from data.js. j.photos may be missing, then the text takes the full width */
pageMenu('journey');
$('#school').innerHTML=school.map(j=>`<article class="idcard" data-in><p class="top">Student card</p><span class="crest" aria-hidden="true">${j.short}</span><h3>${j.org}</h3><p>${j.role}</p><p>${j.when}</p></article>`).join('');

const snap=(n,j)=>`<figure class="photo">${pic(n,`Janu's team at ${j.org}`)}<figcaption>${j.org}</figcaption></figure>`;
$('#all').innerHTML=roles.map(j=>{
  const shots=j.photos||[];
  return `<li class="entry${shots.length?' has-photos':''}" data-in><div class="who"><div><p class="when">${j.when}</p><h3>${j.role}</h3><p class="org">${j.org}</p></div>${j.logo?pic(j.logo,'','mark'):''}</div>
<div class="did"><ul>${j.points.map(x=>`<li>${x}</li>`).join('')}</ul>${j.tags?`<p class="tags">${j.tags.map(t=>`<span>${t}</span>`).join('')}</p>`:''}</div>
${shots.length?`<div class="snapshots">${shots.map(n=>snap(n,j)).join('')}</div>`:''}</li>`}).join('');
/* landscape photos get a wider frame than portrait ones */
$$('.snapshots img').forEach(i=>{const f=()=>i.closest('figure').classList.toggle('wide',i.naturalWidth>i.naturalHeight);i.complete&&i.naturalWidth?f():i.onload=f});

const line=(when,a,b)=>`<li><span>${when}</span><div><b>${a}</b>${b?` ${b}`:''}</div></li>`;
$('#cvact').innerHTML=cv+'<button class="btn" data-open="cv">Read CV</button>';
$('#cvpage').innerHTML=`<header><h3>Janu Pasha Shandy Putra</h3><p>Yogyakarta <a href="mailto:${MAIL}">${MAIL}</a></p></header>
<h4>Education</h4><ul>${school.map(j=>line(j.when,j.org,j.role)).join('')}</ul>
<h4>Organisations and leadership</h4><ul>${roles.map(j=>line(j.when,j.org,j.role)).join('')}</ul>
<h4>Awards</h4><ul class="won">${D.medals.map(m=>line(m.year,m.name,m.rank)).join('')}</ul>
<h4>Skills</h4><p>HTML, CSS, JavaScript, TypeScript, React, Next.js, C++, public speaking, team coordination</p>`;

/* the line turns emerald down to where you are reading */
(()=>{
  const list=$('#all'),items=[...list.children];
  if(still){list.style.setProperty('--fill',1);items.forEach(e=>e.classList.add('past'));return}
  const draw=()=>{
    const y=innerHeight*.62,r=list.getBoundingClientRect();
    list.style.setProperty('--fill',Math.min(1,Math.max(0,(y-r.top-10)/(r.height-20))).toFixed(4));
    items.forEach(e=>e.classList.toggle('past',e.getBoundingClientRect().top+14<y));
  };
  addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);addEventListener('load',draw);draw();
})();
