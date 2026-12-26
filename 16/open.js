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
/* from the menu: a page of the book turns around the spine on the left. Forward, the page you were reading lifts off;
   back, the page you asked for comes over from the left. The leaf carries a still copy, so nothing blinks. */
const leaf=document.createElement('div');leaf.id='leaf';leaf.inert=true;leaf.setAttribute('aria-hidden','true');document.body.append(leaf);
window.flip=id=>{
  const target=q('#'+id),y=Math.max(0,top(target)-(parseFloat(getComputedStyle(target).scrollMarginTop)||0)),fwd=y>scrollY,from=fwd?scrollY:y;
  turn?.kill();gsap.set(leaf,{clearProps:'transform'});
  if(Math.abs(y-scrollY)<4){arrive(target);light(id);landed(id);return}
  const m=document.createElement('div');m.className='mock';m.style.width=cover.clientWidth+'px';
  qa('main>section').forEach(s=>{const t=top(s)-from;if(t<innerHeight&&t+s.offsetHeight>0){if(!m.style.top)m.style.top=t+'px';m.append(copyOf(s))}});
  const shade=document.createElement('i');leaf.replaceChildren(m,shade);
  const jump=()=>{scrollTo({top:y,behavior:'instant'});arrive(target);light(id)};
  turn=gsap.timeline({onComplete(){leaf.style.visibility='hidden';leaf.replaceChildren();turn=null;landed(id)}})
    .set(leaf,{visibility:'visible',transformPerspective:2600,rotationY:fwd?0:-100});
  if(fwd)turn.add(jump,.02).to(leaf,{rotationY:-100,duration:.7,ease:'power2.inOut'},.04).fromTo(shade,{opacity:0},{opacity:.55,duration:.7,ease:'power2.in'},.04);
  else turn.to(leaf,{rotationY:0,duration:.7,ease:'power2.inOut'},.02).fromTo(shade,{opacity:.55},{opacity:0,duration:.7,ease:'power2.out'},.02).add(jump).to({},{duration:.06});
};
})();
