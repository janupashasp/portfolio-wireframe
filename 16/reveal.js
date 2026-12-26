/* things on the page fade in once as you reach them. Anything on screen or above it is simply there. Items: [data-in] */
(()=>{
if(fxOff('reveal')||still||!window.IntersectionObserver)return;
const items=[...document.querySelectorAll('main [data-in]')],cover=document.querySelector('#cover');let armed=false;
const show=e=>{e.classList.remove('fx-wait');io.unobserve(e)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)show(e.target)}),{threshold:.08,rootMargin:'100000px 0px 0px 0px'});
// on the landing page nothing is hidden until the book is open
function arm(){
  if(armed||cover&&(!pastCover()||busy()))return;armed=true;
  items.forEach(e=>{if(e.getBoundingClientRect().top>innerHeight+16){e.classList.add('fx-wait');e.offsetWidth;e.classList.add('fx-in');io.observe(e)}});
}
addEventListener('scroll',arm,{passive:true});addEventListener('load',arm);addEventListener('scene:arrive',arm);
document.addEventListener('focusin',e=>{const c=e.target.closest?.('.fx-wait');if(c)show(c)});
})();
