/* Book opening: scroll drives it, the button only scrolls for you. Reduced motion skips it. */
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!window.gsap)return;
gsap.registerPlugin(ScrollTrigger);
document.documentElement.classList.add('anim');
const q=s=>document.querySelector(s),cover=q('#cover'),book=q('.book'),plate=q('.plate'),world=q('.world'),lid=q('.lid'),keep=q('.keep'),clouds=[q('.c1'),q('.c2'),q('.c3')];
let tl;
function build(){
  tl?.scrollTrigger.kill();tl?.kill();
  gsap.set([book,lid,world,keep,...clouds,'.doors'],{clearProps:'all'});
  const c=cover.getBoundingClientRect(),p=plate.getBoundingClientRect(),b=book.getBoundingClientRect(),cw=cover.clientWidth,ch=cover.clientHeight;
  // S makes the picture on the page cover the screen; the picture is laid out at that size so it ends sharp
  const S=Math.max(cw/p.width,ch/p.height)*1.02,ww=p.width*S,wh=p.height*S,kh=Math.min(ch*.5,cw*1.05),kw=kh*325/466,cl=Math.max(cw*1.25,ww*1.1),low=ch/2-cl*.187/2-10; // lowest cloud ends whole, so the map below joins on plain sky
  gsap.set(world,{width:ww,height:wh,scale:1/S});
  gsap.set(keep,{height:kh,xPercent:-50,yPercent:-50,y:-ch*.03});
  gsap.set(clouds,{width:cl,xPercent:-50,yPercent:-50});
  const k=Math.max(1,Math.min(wh*.55/kh,ww*.8/kw)),px=p.left-b.left+p.width/2,py=p.top-b.top+p.height/2;
  gsap.set(book,{transformOrigin:px+'px '+py+'px'});
  tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.intro',start:0,end:()=>innerHeight*1.1,scrub:.2,onLeave:()=>sessionStorage.setItem('seen',1)}})
    .to('.doors',{autoAlpha:0,y:30,duration:.14},0)
    .to(lid,{rotationY:-172,duration:.55,ease:'sine.inOut'},0)
    .to(book,{x:c.left+cw/2-(p.left+p.width/2),y:c.top+ch/2-(p.top+p.height/2),scale:S,duration:.7,ease:'sine.inOut'},.3)
    .fromTo(keep,{scale:k},{scale:1,duration:.7,ease:'sine.inOut'},.3)
    .fromTo(clouds[0],{x:0,y:-wh*.36},{x:-cw*.1,y:-ch*.36,duration:.7},.3)
    .fromTo(clouds[1],{x:0,y:wh*.33},{x:cw*.1,y:low-Math.max(cl*.047,ch*.1),duration:.7},.3)
    .fromTo(clouds[2],{x:0,y:wh*.44},{x:-cw*.08,y:low,duration:.7},.3);
}
const start=()=>{const y=scrollY;if(y)scrollTo(0,0);build();if(y)scrollTo(0,y)};
build();
// phones fire resize when the address bar moves, so only a real size change rebuilds
let w=innerWidth,h=innerHeight,t;
addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{if(innerWidth===w&&Math.abs(innerHeight-h)<140)return;w=innerWidth;h=innerHeight;start()},200)});
let ride;
const stop=()=>{ride?.kill();ride=null};
['wheel','touchstart','pointerdown','keydown'].forEach(e=>addEventListener(e,stop,{passive:true}));
window.openBook=()=>{
  stop();const o={y:scrollY},map=q('#map');
  ride=gsap.to(o,{y:map.getBoundingClientRect().top+scrollY-(innerWidth<800?0:52),duration:2,ease:'sine.inOut',onUpdate:()=>scrollTo(0,o.y),
    onComplete:()=>{ride=null;const t=map.querySelector('h2');t.tabIndex=-1;t.focus({preventScroll:true})}});
};
})();
