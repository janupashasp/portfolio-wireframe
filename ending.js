/* ending: the book closes at the end of Contact. Shared helpers and events are listed at the top of open.js. */
(()=>{
if(fxOff('ending'))return;
const desk=document.querySelector('#finish'),closed=desk.querySelector('.closed'),end=desk.querySelector('.end');
desk.classList.add('fx-end-desk');
const book=document.createElement('div');book.className='fx-end-book';closed.before(book);book.append(closed);

/* one line, only when every page was seen; guide.js counts them and may have restored its count before this file ran */
const pages=(seen,total)=>{const all=total>0&&seen>=total;if(all)end.textContent=`All ${total} pages collected.`;desk.classList.toggle('fx-end-all',all)};
addEventListener('pages:change',e=>pages(e.detail.seen,e.detail.total));
const now=document.querySelector('#home .count')?.textContent.match(/(\d+)\D+(\d+)/);if(now)pages(+now[1],+now[2]);

const say=()=>dispatchEvent(new CustomEvent('book:closed'));
let shut=say,again; // without motion the book is closed from the start
if(!still){
  // the last page of the story is a page in the book: it starts full screen, then we step back out of it
  book.insertAdjacentHTML('beforeend','<div class="fx-end-page" aria-hidden="true"><div class="fx-end-view"><img src="assets/land.webp" alt="" width="1348" height="516"><p>The last page</p></div></div><div class="fx-end-lid" aria-hidden="true"><div class="fx-end-in"></div><div class="fx-end-out"></div></div>');
  const [page,lid]=book.querySelectorAll('.fx-end-page,.fx-end-lid'),[inside,outside]=lid.children,view=page.firstChild;
  desk.classList.add('fx-zoom');
  const reveal=()=>desk.classList.remove('fx-hold');desk.addEventListener('focusin',reveal);
  let close,timer;
  /* measure with the book at rest, then scale it until its page covers the screen (same idea as the opening, backwards) */
  const build=()=>{
    close?.kill();clearTimeout(timer);gsap.set([book,lid,inside,outside,page,view],{clearProps:'all'});
    const w=desk.clientWidth,h=innerHeight-(innerWidth<800?60:52),d=desk.getBoundingClientRect(),b=book.getBoundingClientRect(),p=page.getBoundingClientRect();
    const S=Math.max(w/p.width,h/p.height),ox=p.left-b.left+p.width/2,oy=p.top-b.top+p.height/2;
    gsap.set(view,{width:w,height:h,left:(p.width-w)/2,top:(p.height-h)/2,scale:1/S});
    gsap.set(lid,{transformPerspective:700,rotationY:-172});
    gsap.set(book,{transformOrigin:ox+'px '+oy+'px',x:d.left+w/2-(b.left+ox),y:d.top+h/2-(b.top+oy),scale:S,zIndex:2,force3D:false});
    desk.classList.add('fx-hold');
    close=gsap.timeline({paused:true,onComplete(){gsap.set(book,{clearProps:'transform,zIndex'});reveal();say()}})
      .to(book,{x:0,y:0,scale:1,duration:1.2,ease:'power2.inOut',force3D:false},.35)
      // swap the two faces while the board is edge-on; Safari gets backface-visibility wrong here
      .to(lid,{rotationY:-90,duration:.6,ease:'sine.in'},1.6)
      .set(inside,{autoAlpha:0},2.2).set(outside,{autoAlpha:1},2.2)
      .to(lid,{rotationY:0,duration:.6,ease:'sine.out'},2.2)
      .set(page,{autoAlpha:0},2.8);
  };
  shut=()=>{close.play();timer=setTimeout(()=>{close.progress(1);reveal()},5000)};
  again=build;
  build();addEventListener('load',()=>{if(!done)build()});
  let width=innerWidth;addEventListener('resize',()=>{if(innerWidth!==width){width=innerWidth;done=false;build()}});
}
/* when most of the book is on screen (the menu bar does not count) and nothing else is moving or covering it */
let near=false,done=false,wait;
const moving=()=>!!document.querySelector('.fx-tap-pop,.fx-page')||document.getAnimations().some(a=>!(a instanceof CSSTransition)&&a.effect?.target?.closest?.('main .card'));
// starts once the last page fills the screen; scrolling back above it sets the page up again
function look(){
  const top=desk.getBoundingClientRect().top;near=top<innerHeight*.25;
  if(near&&!done)ready();else if(top>innerHeight&&done&&again){done=false;again()}
}
const ready=()=>{clearTimeout(wait);if(!near||done)return;
  if(!pastCover()||busy()||moving()||document.querySelector('dialog[open]')){wait=setTimeout(ready,150);return}
  done=true;shut()};
addEventListener('scroll',look,{passive:true});addEventListener('scene:arrive',look);
})();
