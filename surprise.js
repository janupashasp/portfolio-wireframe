/* surprise: tap an illustration title. Shared helpers and events are listed at the top of open.js. */
(()=>{
if(fxOff('surprise'))return;
const main=document.querySelector('main'),arts=[...main.querySelectorAll('.head .art')];
arts.forEach(b=>b.classList.add('fx-tap'));
// nothing may move, so the pictures are plain pictures again and not buttons that do nothing
if(still){arts.forEach(b=>{b.disabled=true;b.setAttribute('aria-label',b.getAttribute('aria-label').split(',')[0])});return}
const UP='assets/book-up.webp',DOWN='assets/book-down.webp',PAGES=[1,2,3].map(n=>`assets/page${n}.webp`),
  SCRAPS=['s1','tag','s2','s4','tape','s3','tag','s1'].map(n=>`assets/${n}.webp`);
addEventListener('load',()=>[DOWN,...PAGES].forEach(s=>{new Image().src=s}));
/* Every show gets: t the timeline, add(src,width) a new piece, at(x,y) a point on the picture (0 to 1), k the picture size (1 on a laptop), pic.
   Everything ends before 0.95s. */
const flap=(t,e,d,from=0)=>{for(let i=1;i*.12<d;i++)t.set(e,{attr:{src:i%2?DOWN:UP}},from+i*.12)};
const fade=(t,e,end)=>t.to(e,{opacity:0,duration:.16},end-.16);
const SHOW={
  // the workshop hops and its chimney puffs three paper clouds
  's-work'({t,add,at,k,pic}){
    t.to(pic,{y:-14*k,duration:.16,ease:'power2.out',yoyo:true,repeat:1}).to(pic,{y:-5*k,duration:.09,ease:'power2.out',yoyo:true,repeat:1});
    const [x,y]=at(.67,.05);
    [[30,-14,52],[66,-26,64],[104,-12,56]].forEach(([dx,dy,w],i)=>{const e=add(`assets/cloud${i+1}.webp`,w*k),s=i*.13;e.style.height=w*k*.42+'px';
      t.fromTo(e,{x,y,scale:.2,rotation:-8},{x:x+dx*k,y:y+dy*k,scale:1,rotation:6,duration:.6,ease:'power2.out'},s);fade(t,e,s+.64)});
  },
  // three winged books leave from the castle's towers
  's-xp'({t,add,at,k}){
    [[.65,.1,150,-50,74],[.9,.3,250,-46,64],[.14,.3,-46,-74,58]].forEach(([px,py,dx,dy,w],i)=>{const e=add(UP,w*k),[x,y]=at(px,py),s=i*.08;
      t.fromTo(e,{x,y,scaleX:dx<0?-.25:.25,scaleY:.25},{scaleX:dx<0?-1:1,scaleY:1,duration:.3,ease:'power2.out'},s).to(e,{x:x+dx*k,duration:.76,ease:'sine.in'},s).to(e,{y:y+dy*k,duration:.76,ease:'sine.out'},s);
      flap(t,e,.76,s);fade(t,e,s+.76)});
  },
  // loose pages burst out of the school's bell tower and fall
  's-edu'({t,add,at,k}){
    const [x,y]=at(.5,.12);
    [[-54,-34],[-26,-58],[14,-66],[48,-50],[84,-34],[118,-16]].forEach(([dx,dy],i)=>{const e=add(PAGES[i%3],(30+i%3*5)*k),s=i*.02,r=dx<0?-1:1;
      t.fromTo(e,{x,y,scale:.3},{scale:1,duration:.2},s).to(e,{x:x+dx*1.25*k,rotation:r*(50+i*22),duration:.82,ease:'sine.out'},s)
       .to(e,{y:y+dy*k,duration:.24,ease:'power2.out'},s).to(e,{y:y+(96+i%3*22)*k,duration:.6,ease:'power1.in'},s+.24);fade(t,e,s+.84)});
  },
  // the tower wobbles and pops scraps of paper and stamps
  's-award'({t,add,at,k,pic}){
    t.set(pic,{transformOrigin:'50% 92%'}).to(pic,{keyframes:{rotation:[0,-5,4,-2.5,1.2,0]},duration:.62,ease:'none'},0);
    const [x,y]=at(.5,.05);
    SCRAPS.forEach((src,i)=>{const e=add(src,(/tag|tape/.test(src)?34:22)*k),dx=-62+i*24,dy=-(34+[8,30,18,42,26,36,12,22][i]);
      t.fromTo(e,{x,y,scale:.3},{scale:1,duration:.16},.04).to(e,{x:x+dx*k,rotation:(i%2?1:-1)*(80+i*20),duration:.86,ease:'power1.out'},.04)
       .to(e,{y:y+dy*k,duration:.32,ease:'power2.out'},.04).to(e,{y:y+(46+i%3*20)*k,duration:.54,ease:'power1.in'},.36);fade(t,e,.92)});
  },
  // one winged book crosses the village
  's-hello'({t,add,at,pic}){
    const w=Math.max(64,pic.offsetWidth*.1),e=add(UP,w),[x,y]=at(0,.62),[x2]=at(1,0),h=pic.offsetHeight;
    t.fromTo(e,{x:x+w*.2,y,opacity:0},{x:x2-w*.2,duration:.92,ease:'sine.inOut'},0).to(e,{opacity:1,duration:.1},0)
     .to(e,{y:y-h*.34,rotation:-6,duration:.5,ease:'sine.inOut'},0).to(e,{y:y-h*.22,rotation:6,duration:.42,ease:'sine.inOut'},.5);
    flap(t,e,.92);fade(t,e,.93);
  }
};
let running=false;
main.addEventListener('click',ev=>{
  const art=ev.target.closest('.head .art');if(!art||running)return;
  const show=SHOW[Object.keys(SHOW).find(c=>art.closest('section').classList.contains(c))];if(!show)return;
  running=true;
  const pic=art.querySelector('img'),pop=document.createElement('span');pop.className='fx-tap-pop';pop.setAttribute('aria-hidden','true');art.after(pop);
  const a=art.getBoundingClientRect(),p=pop.getBoundingClientRect();
  const add=(src,w)=>{const e=new Image();e.alt='';e.src=src;e.style.width=w+'px';pop.append(e);gsap.set(e,{xPercent:-50,yPercent:-50});return e};
  const t=gsap.timeline({onComplete(){pop.remove();gsap.set(pic,{clearProps:'transform,transformOrigin'});running=false}});
  show({t,add,pic,k:art.offsetWidth/120,at:(x,y)=>[a.left-p.left+a.width*x,a.top-p.top+a.height*y]});
});
})();
