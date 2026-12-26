/* guide: the winged book shows where you are; collected pages. Shared helpers and events are listed at the top of open.js. */
(()=>{
if(fxOff('guide'))return;
const q=s=>document.querySelector(s),parts=[...document.querySelectorAll('main>section')],ids=parts.map(s=>s.id);
const bar=q('#bar'),home=q('#home'),slot=home.querySelector('.count'),finish=q('#finish'),wide=matchMedia('(min-width:1024px)');

/* laptop: a book in the right margin. smaller screens: a line on the edge of the menu, and the menu's own book slot */
const book=document.createElement('button');book.type='button';book.className='fx-guide';book.title='Back to the map';
book.innerHTML='<span class="fx-wings"><img src="assets/book-up.webp" alt="" width="52" height="48"><img src="assets/book-down.webp" alt="" width="52" height="48"></span><span class="fx-count"></span>';
book.onclick=()=>toMap();bar.after(book);
const wings=book.firstChild,count=book.lastChild;
const line=document.createElement('i');line.className='fx-line';line.setAttribute('aria-hidden','true');bar.append(line);
home.classList.add('fx-home');slot.classList.add('fx-count');

/* pages already collected in this visit; a browser that blocks storage simply starts at 0 */
const KEY='pages';let seen=[];
try{seen=(sessionStorage.getItem(KEY)||'').split(',').filter(i=>ids.includes(i))}catch{}
function show(){
  count.textContent=slot.textContent=`${seen.length}/${ids.length}`;
  [book,home].forEach(b=>b.setAttribute('aria-label',`Back to the map, ${seen.length} of ${ids.length} pages seen`));
}
const tell=()=>dispatchEvent(new CustomEvent('pages:change',{detail:{seen:seen.length,total:ids.length}}));
const hop=e=>{if(!still)e.animate([{scale:1},{scale:1.35,offset:.35},{scale:.94,offset:.7},{scale:1}],{duration:380,easing:'ease-out'})};
function collect(id){
  seen.push(id);try{sessionStorage.setItem(KEY,seen.join())}catch{}
  tell();
  const land=()=>{show();hop(wide.matches?wings:slot)};
  if(still||!wide.matches||!book.classList.contains('on')||book.classList.contains('gone'))return land();
  // a loose page flies from the title to the book
  const a=q('#'+id+' h2').getBoundingClientRect(),b=wings.getBoundingClientRect(),p=new Image();
  p.className='fx-page';p.alt='';p.src=`assets/page${ids.indexOf(id)%3+1}.webp`;document.body.append(p);
  const x=a.right-20,y=Math.min(innerHeight-90,Math.max(70,a.top)),dx=b.left+b.width/2-x-20,dy=b.top+b.height/2-y-23;
  p.style.left=x+'px';p.style.top=y+'px';
  p.animate([{transform:'rotate(-8deg) scale(.5)',opacity:0},{transform:'translate(0,-14px) rotate(-12deg) scale(1)',opacity:1,offset:.2},
    {transform:`translate(${dx*.6}px,${dy*.6-50}px) rotate(14deg) scale(1)`,offset:.62},{transform:`translate(${dx}px,${dy}px) rotate(30deg) scale(.35)`,opacity:1}],{duration:500,easing:'ease-in-out',fill:'both'})
    .onfinish=()=>{p.remove();land()};
}

/* which section you are reading: same line as the menu highlight, about a third down. The end of the page is always the last one */
let here=null,since;
function look(end){
  let id=null;
  if(pastCover()){const y=innerHeight*.33;id=end?ids.at(-1):parts.find(s=>{const r=s.getBoundingClientRect();return r.top<=y&&r.bottom>y})?.id||(parts.at(-1).getBoundingClientRect().bottom<=y?ids.at(-1):null)}
  if(id===here)return;
  here=id;stay();
}
function stay(){
  clearTimeout(since);
  if(here&&!seen.includes(here))since=setTimeout(()=>{if(busy())stay();else if(pastCover())collect(here)},600);
}

let due=0,rest;
function draw(){
  due=0;
  const start=parts[0].getBoundingClientRect().top+scrollY,max=document.documentElement.scrollHeight-innerHeight,end=finish.getBoundingClientRect().top,last=Math.min(max,end+scrollY),p=Math.min(1,Math.max(0,(scrollY-start)/Math.max(1,last-start)));
  line.style.transform=`scaleX(${p})`;
  book.style.transform=`translateY(${still?0:p*(innerHeight-180-book.offsetHeight)}px)`;
  book.classList.toggle('on',pastCover());
  // the story turns back into the big book on the desk: one book on screen is enough
  book.classList.toggle('gone',end<(finish.matches('.fx-end')?0:innerHeight*.6));
  look(scrollY>=max-2);
}
const ask=()=>{due||=requestAnimationFrame(draw)};
addEventListener('scroll',()=>{
  ask();if(still)return;
  book.classList.add('fly');clearTimeout(rest);rest=setTimeout(()=>book.classList.remove('fly'),150);
},{passive:true});
addEventListener('resize',ask);new ResizeObserver(ask).observe(q('main'));
addEventListener('scene:arrive',()=>{stay();ask()});
// ending.js loads later and needs the pages kept from before a reload
addEventListener('DOMContentLoaded',tell);
show();ask();
})();
