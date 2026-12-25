/* Book opening: scroll drives it, the button only scrolls for you. Reduced motion skips it. */
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!window.gsap)return;
gsap.registerPlugin(ScrollTrigger);
document.documentElement.classList.add('anim');
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],intro=q('.intro'),cover=q('#cover'),book=q('.book'),plate=q('.plate'),world=q('.world'),lid=q('.lid'),front=q('.front'),inner=q('.inner'),work=q('#projects'),nav=q('nav');
let tl;
const mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function build(){
  tl?.scrollTrigger.kill();tl?.kill();
  const places=qa('.place'),slots=qa('nav a');
  gsap.set([cover,book,lid,front,inner,'.sheet',plate,world,'.note','.paper','.doors',nav,...places],{clearProps:'all'});
  // the page inside the book is a still copy of the real Work section, so the zoom ends exactly on it
  if(!world.firstChild){const m=document.createElement('div'),s=work.cloneNode(true);m.className='mock';[s,...s.querySelectorAll('[id]')].forEach(e=>e.removeAttribute('id'));s.querySelectorAll('img').forEach(i=>{i.loading='eager'});m.append(s);world.append(m)}
  const c=cover.getBoundingClientRect(),p=plate.getBoundingClientRect(),b=book.getBoundingClientRect(),cw=cover.clientWidth,ch=cover.clientHeight;
  const S=Math.max(cw/p.width,ch/p.height),ww=p.width*S;
  gsap.set(world,{width:ww,height:p.height*S,scale:1/S});
  gsap.set(world.firstChild,{width:cw,left:(ww-cw)/2});
  gsap.set(book,{transformOrigin:(p.left-b.left+p.width/2)+'px '+(p.top-b.top)+'px'});
  gsap.set(lid,{transformPerspective:1700});
  tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:intro,start:0,end:()=>intro.offsetHeight-cover.offsetHeight-2,scrub:.2,onLeave:()=>sessionStorage.setItem('seen',1)}})
    .to(['.note','.paper','.doors'],{autoAlpha:0,duration:.14},0)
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
let ride;
const stop=()=>{ride?.kill();ride=null};
['wheel','touchstart','pointerdown','keydown'].forEach(e=>addEventListener(e,stop,{passive:true}));
window.openBook=()=>{
  stop();const o={y:scrollY};
  ride=gsap.to(o,{y:work.getBoundingClientRect().top+scrollY,duration:2,ease:'sine.inOut',onUpdate:()=>scrollTo(0,o.y),
    onComplete:()=>{ride=null;const t=work.querySelector('h2');t.tabIndex=-1;t.focus({preventScroll:true})}});
};
})();
