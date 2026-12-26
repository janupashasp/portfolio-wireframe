/* guide: how far you are in the story, and which pages you have seen. Shared helpers are listed at the top of shared.js. */
(()=>{
if(fxOff('guide'))return;
const q=s=>document.querySelector(s),parts=[...document.querySelectorAll('main>section')],ids=parts.map(s=>s.id);
const bar=q('#bar'),home=q('#home'),slot=home.querySelector('.count'),finish=q('#finish');

/* a gold line on the edge of the menu, and the count on the menu's own book */
const line=document.createElement('i');line.className='fx-line';line.setAttribute('aria-hidden','true');bar.append(line);
home.classList.add('fx-home');slot.classList.add('fx-count');home.title='Back to the map';

/* pages already collected in this visit; a browser that blocks storage simply starts at 0 */
const KEY='16-pages';let seen=[];
try{seen=(sessionStorage.getItem(KEY)||'').split(',').filter(i=>ids.includes(i))}catch{}
function show(){slot.textContent=`${seen.length}/${ids.length}`;home.setAttribute('aria-label',`Back to the map, ${seen.length} of ${ids.length} pages seen`)}
const tell=()=>dispatchEvent(new CustomEvent('pages:change',{detail:{seen:seen.length,total:ids.length}}));
function collect(id){seen.push(id);try{sessionStorage.setItem(KEY,seen.join())}catch{}tell();show()}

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

let due=0;
function draw(){
  due=0;
  const start=parts[0].getBoundingClientRect().top+scrollY,max=document.documentElement.scrollHeight-innerHeight,last=Math.min(max,finish.getBoundingClientRect().top+scrollY);
  line.style.transform=`scaleX(${Math.min(1,Math.max(0,(scrollY-start)/Math.max(1,last-start)))})`;
  look(scrollY>=max-2);
}
const ask=()=>{due||=requestAnimationFrame(draw)};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);new ResizeObserver(ask).observe(q('main'));
addEventListener('scene:arrive',()=>{stay();ask()});
// ending.js loads later and needs the pages kept from before a reload
addEventListener('DOMContentLoaded',tell);
show();ask();
})();
