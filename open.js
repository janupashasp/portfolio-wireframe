/* ---------- shared by the extras (stick, guide, sky, surprise, ending) ----------
   fxOff(name)   true when the address has ?off=name,name
   still         true for reduced motion, or when GSAP did not load
   pastCover()   true once the opening is behind you (sections already sit under the pinned cover before that)
   busy()        true during an opening ride or a page flip
   store(k,v)    session storage that never throws: read, write, or remove with v = null
   light(id)     marks a section in the menu
   toMap()       in story.js: closes a dialog, goes to the cover, focuses the first map link
   events on window: scene:arrive {detail: section id} when a ride or flip lands (not when the visitor interrupts it),
                     pages:change {detail: {seen,total}} from guide.js
   copyOf(section)  a still copy of a section without ids, for a page inside a book
   sections are cloned into the book, so feature CSS starts with "main " */
window.fxOff=n=>(new URLSearchParams(location.search).get('off')||'').split(',').includes(n);
window.still=matchMedia('(prefers-reduced-motion: reduce)').matches||!window.gsap;
window.pastCover=()=>scrollY>=document.querySelector('.cover').offsetHeight/2;
window.busy=()=>false;
window.store=(k,v)=>{try{return v===undefined?sessionStorage.getItem(k):v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch{return null}};
window.light=id=>document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.dataset.go===id));
window.copyOf=s=>{
  const c=s.cloneNode(true);[c,...c.querySelectorAll('[id]')].forEach(e=>e.removeAttribute('id'));
  c.querySelectorAll('img').forEach(i=>{i.loading='eager'});return c;
};
/* Book opening: scroll drives it, the button only scrolls for you. Reduced motion skips it. */
(()=>{
if(still)return;
gsap.registerPlugin(ScrollTrigger);
document.documentElement.classList.add('anim');
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],intro=q('.intro'),cover=q('#cover'),book=q('.book'),plate=q('.plate'),world=q('.world'),lid=q('.lid'),front=q('.front'),inner=q('.inner'),work=q('#projects'),nav=q('nav');
let tl;
const mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
/* the page inside the book is a still copy of the section you are heading to, so the zoom ends exactly on it */
function paint(target){
  const m=document.createElement('div');m.className='mock';
  for(let s=target,n=0;s&&n<3;s=s.nextElementSibling,n++)m.append(copyOf(s));
  const sky=getComputedStyle(target),bg=sky.getPropertyValue('--bg');
  // nothing follows the last section, so the page simply stays night below it
  world.replaceChildren(m);world.style.background=target.nextElementSibling?bg:`linear-gradient(${bg},${sky.getPropertyValue('--bg2')} ${target.offsetHeight}px)`;
  // the opening ends 2px before Work reaches the top, so its copy sits 2px lower too
  gsap.set(m,{top:target===work?2:0,width:cover.clientWidth,left:(parseFloat(world.style.width)-cover.clientWidth)/2});
}
function build(){
  tl?.scrollTrigger.kill();tl?.kill();
  const places=qa('.place'),slots=qa('nav a');
  gsap.set([cover,book,lid,front,inner,'.sheet',plate,world,'.tag','.prints','.paper','.way','.links','.doors',nav,...places],{clearProps:'all'});gsap.set('.flyer',{clearProps:'opacity,visibility'});
  const c=cover.getBoundingClientRect(),p=plate.getBoundingClientRect(),b=book.getBoundingClientRect(),cw=cover.clientWidth,ch=cover.clientHeight;
  const S=Math.max(cw/p.width,ch/p.height),ww=p.width*S;
  gsap.set(world,{width:ww,height:p.height*S,scale:1/S});
  paint(work);
  gsap.set(book,{transformOrigin:(p.left-b.left+p.width/2)+'px '+(p.top-b.top)+'px'});
  gsap.set(lid,{transformPerspective:1700});
  tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:intro,start:0,end:()=>intro.offsetHeight-cover.offsetHeight-2,scrub:.2,onLeave:()=>store('seen',1)}})
    .to(['.tag','.prints','.paper','.way','.flyer','.links','.doors'],{autoAlpha:0,duration:.14},0)
    .to('.prints',{x:-70,duration:.14},0)
    .set(['.sheet',plate],{autoAlpha:1},.001) // hidden while closed, so a slow cover image never shows the page
    // swap the two faces while the lid is edge-on; Safari gets backface-visibility wrong here
    .to(lid,{rotationY:-90,duration:.25,ease:'sine.in'},0)
    .set(front,{autoAlpha:0},.25).set(inner,{autoAlpha:1},.25)
    .to(lid,{rotationY:-172,duration:.25,ease:'sine.out'},.25)
    .to(book,{x:c.left+cw/2-(p.left+p.width/2),y:c.top-p.top,scale:S,duration:.68,ease:'sine.inOut'},.3);
  // each label flies from the map to its own place in the bar
  places.forEach((e,i)=>{
    const n=slots[i],[x,y]=mid(e),[nx,ny]=mid(n);
    tl.to(e,{x:nx-(x-c.left),y:ny-(y-c.top),rotation:0,scale:Math.min(.8,n.offsetWidth/(e.offsetWidth+10)),duration:.6,ease:'sine.inOut'},.1+i*.035);
  });
  tl.fromTo(nav,{autoAlpha:0},{autoAlpha:1,duration:.08},.86).set(places,{autoAlpha:0},.95).set(cover,{autoAlpha:0},1);
  tl.scrollTrigger.refresh();tl.progress(tl.scrollTrigger.progress);
}
// measure again whenever the book or screen really changes size (sizes use svh, so a phone's address bar does not trigger it)
let last='';
const ro=new ResizeObserver(()=>{const k=[book.offsetWidth,book.offsetTop,cover.clientWidth,cover.clientHeight].join();if(k!==last){last=k;build()}});
addEventListener('DOMContentLoaded',()=>{ro.observe(cover);ro.observe(book)});
let ride,turn;
pastCover=()=>scrollY>=intro.offsetHeight-cover.offsetHeight-3;
busy=()=>!!ride||!!turn?.isActive();
const landed=id=>dispatchEvent(new CustomEvent('scene:arrive',{detail:id}));
const stop=()=>{if(!ride)return;ride.kill();ride=null;paint(work)};
['wheel','touchstart','pointerdown','keydown'].forEach(e=>addEventListener(e,stop,{passive:true}));
const top=e=>e.getBoundingClientRect().top+scrollY;
const arrive=t=>{const h=t.querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true})};
// from the cover: open the book straight onto the chosen section
window.openBook=(id='projects')=>{
  stop();const o={y:scrollY},target=q('#'+id);paint(target);
  light(id);
  // other sections: stop just short of the end, while the page in the book still covers Work
  ride=gsap.to(o,{y:target===work?top(work):(intro.offsetHeight-cover.offsetHeight)*.988,duration:1.8,ease:'sine.inOut',onUpdate:()=>scrollTo(0,o.y),
    onComplete:()=>{ride=gsap.delayedCall(.35,()=>{ride=null;if(target!==work)scrollTo(0,top(target));arrive(target);paint(work);landed(id)})}});
};
// from the navigation bar: a sheet of paper sweeps across and uncovers the next section
const sheet=document.createElement('div');sheet.id='flip';sheet.setAttribute('aria-hidden','true');sheet.innerHTML='<i></i><i></i><img alt=""><b></b>';document.body.append(sheet);
window.flip=id=>{
  const target=q('#'+id),link=q('nav a[data-go="'+id+'"]');turn?.kill();
  sheet.style.background=getComputedStyle(target).getPropertyValue('--bg')||'#e9b77d';
  sheet.querySelector('img').src=link.querySelector('img').src;sheet.querySelector('b').textContent=link.textContent;
  turn=gsap.timeline().set(sheet,{visibility:'visible',xPercent:108})
    .to(sheet,{xPercent:0,duration:.32,ease:'power2.in'})
    .add(()=>{scrollTo({top:top(target)-(parseFloat(getComputedStyle(target).scrollMarginTop)||0),behavior:"instant"});arrive(target);light(id)})
    .to(sheet,{xPercent:-108,duration:.38,ease:'power2.out'},'+=.18')
    .set(sheet,{visibility:'hidden'}).add(()=>{turn=null;landed(id)});
};
})();
