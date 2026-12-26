/* ending: the scroll turns the last screen of Contact back into a page of the book, pulls the letter out and closes the back board.
   The opening in open.js, mirrored. Shared helpers and events are listed at the top of open.js. */
(()=>{
const q=s=>document.querySelector(s),finish=q('#finish'),end=finish.querySelector('.end');
/* one line, only when every page was seen; guide.js counts them and may have restored its count before this file ran */
const pages=(seen,total)=>{end.hidden=!(total>0&&seen>=total);end.textContent=`All ${total} pages collected.`};
addEventListener('pages:change',e=>pages(e.detail.seen,e.detail.total));
// without motion the footer is simply the desk with the closed book
if(fxOff('ending')||still)return;

const desk=finish.querySelector('.desk'),book=desk.querySelector('.back'),env=desk.querySelector(':scope>.env'),again=desk.querySelector('.again'),contact=q('#contact');
book.innerHTML='<div class="fx-end-sheet"></div><div class="fx-end-page"><div class="fx-end-view" inert></div></div><div class="fx-end-lid"><div class="fx-end-in"></div><div class="fx-end-out"></div></div>';
book.setAttribute('aria-hidden','true');
const [sheet,page,lid]=book.children,[inside,outside]=lid.children,view=page.firstChild;
finish.classList.add('fx-end');
const mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
let tl;
function build(){
  tl?.scrollTrigger.kill();tl?.kill();
  gsap.set([desk,book,sheet,page,view,lid,inside,outside,env,again],{clearProps:'all'});
  const w=desk.clientWidth,h=desk.clientHeight,d=desk.getBoundingClientRect(),b=book.getBoundingClientRect(),p=page.getBoundingClientRect();
  const S=Math.max(w/p.width,h/p.height),vw=p.width*S,vh=p.height*S;
  // the page holds the end of the story: Contact at the bottom and as much of the sections before it as fits
  const m=document.createElement('div');m.className='mock';
  for(let s=contact,tall=0;s&&tall<vh;s=s.previousElementSibling){m.prepend(copyOf(s));tall+=s.offsetHeight}
  view.replaceChildren(m);
  const sky=getComputedStyle(contact);
  gsap.set(view,{width:vw,height:vh,scale:1/S,background:sky.getPropertyValue('--bg2')});
  gsap.set(m,{width:w,left:(vw-w)/2});
  const letter=m.querySelector('.env'),slide=innerWidth<800?-b.width*.3:0; // a phone shows more of the open board this way
  // where the letter lies on the page once the book is on the desk
  const [lx,ly]=mid(letter),[ex,ey]=mid(env),from={x:lx+slide-ex,y:ly-ey,scale:letter.offsetWidth/S/env.offsetWidth};
  gsap.set(book,{transformOrigin:(p.left-b.left+p.width/2)+'px '+(p.bottom-b.top)+'px',x:d.left+w/2-(p.left+p.width/2),y:d.bottom-p.bottom,scale:S});
  gsap.set(lid,{transformPerspective:1700,rotationY:172});
  gsap.set([env,again],{autoAlpha:0});
  tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:finish,start:'top top',end:()=>'+='+(finish.offsetHeight-desk.offsetHeight),scrub:.2}})
    .set(desk,{autoAlpha:1},.001)
    .to(book,{x:slide,y:0,scale:1,duration:.5,ease:'sine.inOut'},.001)
    // the letter on the page becomes the real one and is pulled out onto the desk
    .set(letter,{autoAlpha:0},.5).set(env,{autoAlpha:1},.5)
    .fromTo(env,{x:from.x,scale:from.scale},{x:0,scale:1,duration:.2,ease:'sine.inOut',immediateRender:false},.5)
    .fromTo(env,{y:from.y},{y:0,duration:.2,ease:'power1.inOut',immediateRender:false},.5)
    // swap the two faces while the board is edge-on; Safari gets backface-visibility wrong here
    .to(lid,{rotationY:90,duration:.14,ease:'sine.in'},.66)
    .set(inside,{autoAlpha:0},.8).set(outside,{autoAlpha:1},.8)
    .to(lid,{rotationY:0,duration:.14,ease:'sine.out'},.8)
    .to(book,{x:0,duration:.28,ease:'sine.inOut'},.66)
    .set([page,sheet],{autoAlpha:0},.94)
    .fromTo(again,{autoAlpha:0,y:14},{autoAlpha:1,y:0,duration:.06},.94);
  tl.scrollTrigger.refresh();tl.progress(tl.scrollTrigger.progress);
}
// measure again when the screen or Contact really changes size (lvh, so a phone's address bar does not trigger it)
let last='';
const ro=new ResizeObserver(()=>{const k=[desk.clientWidth,desk.clientHeight,book.offsetWidth,contact.offsetHeight,env.offsetTop].join();if(k!==last){last=k;build()}});
[desk,book,contact].forEach(e=>ro.observe(e));
})();
