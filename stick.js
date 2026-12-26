/* stick: cards are taped on as you reach them. Shared helpers and events are listed at the top of open.js. */
(()=>{
if(fxOff('stick')||still||!window.IntersectionObserver)return;
const cards=[...document.querySelectorAll('main .card:not(.letter)')],waiting=new Set();
let armed=false,free=0,press=[];
const tapes=c=>c.querySelectorAll(':scope>.tape');
const show=c=>{waiting.delete(c);io.unobserve(c);c.classList.remove('fx-wait')};
const ready=()=>pastCover()&&!busy();
/* the card drops into place, then its tape is pressed on. Big sheets turn less, so their far corner does not swing */
function stick(c,delay){
  show(c);
  const deg=Math.min(2,700/Math.max(c.offsetWidth,c.offsetHeight))*(cards.indexOf(c)%2?-1:1);
  c.animate([{opacity:0,translate:'0 -14px',rotate:deg+'deg'},{opacity:1,offset:.5},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:450,delay,fill:'backwards',easing:'cubic-bezier(.3,1.45,.5,1)'});
  tapes(c).forEach(t=>t.animate([{opacity:0,scale:1.5},{opacity:1,scale:1}],{duration:160,delay:delay+450,fill:'backwards',easing:'ease-in'}));
}
/* cards that are on screen when you land never disappear: only their tape gets a push */
function push(){
  if(!press.length||!ready())return;
  press.forEach((c,i)=>tapes(c).forEach(t=>t.animate({scale:[1,1.2,1]},{duration:160,delay:Math.min(i,4)*60})));press=[];
}
/* the top margin counts cards above the screen as reached, so a jump past them leaves nothing hidden */
const io=new IntersectionObserver(es=>{
  const now=performance.now();
  es.forEach(e=>{
    const c=e.target;if(!e.isIntersecting||!waiting.has(c))return;
    if(e.boundingClientRect.bottom<0)return show(c);
    // the copy inside the book, or the sheet sweeping across, already shows these as finished
    if(!ready()){show(c);press.push(c);return}
    const at=Math.max(now,free);
    if(at-now>=240)return show(c); // four in the queue, the rest are simply there
    free=at+60;stick(c,at-now);
  });
  push();
},{threshold:.15,rootMargin:'100000px 0px 0px 0px'});
const box=c=>c.getBoundingClientRect(),seen=c=>{const r=box(c);return r.bottom>0&&r.top<innerHeight};
/* hiding starts once, when the opening is over, and only for cards still below the screen */
function arm(){
  if(armed||!ready())return;armed=true;
  cards.forEach(c=>{if(box(c).top>innerHeight+16){waiting.add(c);c.classList.add('fx-wait');io.observe(c)}else if(seen(c))press.push(c)});
}
const check=()=>{arm();push()};
addEventListener('scroll',check,{passive:true});
addEventListener('load',check);
addEventListener('scene:arrive',()=>{[...waiting].filter(seen).forEach(c=>{show(c);press.push(c)});check()});
document.addEventListener('focusin',e=>{const c=e.target.closest?.('.fx-wait');if(c)show(c)});
})();
