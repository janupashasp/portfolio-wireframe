/* Things to play with on the cover. Everything here is extra: each action also has a plain button or link. */
(()=>{
if(!window.gsap||!window.Draggable)return;
gsap.registerPlugin(Draggable,InertiaPlugin);
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const wide=matchMedia('(min-width:1000px)'),mouse=matchMedia('(hover:hover)').matches;
const cover=q('#cover'),chart=q('.chart');

/* 1. loose papers: drag or toss them, a plain click still opens the project */
const papers=[...qa('#prints .print'),q('.tag')],keep=[...qa('.doors .btn'),...qa('.links>*'),...qa('.place b')];
let top=5,drags=[];
function loose(){
  drags.forEach(d=>d.kill());drags=[];gsap.set(papers,{clearProps:'transform,zIndex,touchAction,cursor,userSelect'});
  if(!wide.matches)return;
  papers.forEach(e=>{
    const tilt=gsap.getProperty(e,'rotation');
    // a paper left on top of a button or a map label slides home, so nothing stays covered
    const settle=()=>{if(keep.some(k=>Draggable.hitTest(e,k)))gsap.to(e,{x:0,y:0,duration:still?0:.45,ease:'power2.out'})};
    drags.push(...Draggable.create(e,{type:'x,y',bounds:cover,edgeResistance:.8,dragClickables:true,minimumMovement:6,inertia:!still,maxDuration:.7,cursor:'grab',activeCursor:'grabbing',zIndexBoost:false,
      onDragStart(){e.style.zIndex=++top;cover.classList.add('played');gsap.to(e,{scale:1.05,rotation:tilt*.3,duration:still?0:.15})},
      onDragEnd(){gsap.to(e,{scale:1,rotation:tilt,duration:still?0:.25});if(still||!this.isThrowing)settle()},
      onThrowComplete:settle}));
  });
}
wide.addEventListener('change',loose);loose();
let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;loose()}});

/* 2. the winged book travels the route to the place you point at */
const fly=new Image();fly.className='flyer';fly.alt='';fly.src='assets/book-up.webp';chart.append(fly);
new Image().src='assets/book-down.webp';
// t: distance along the route, k: 0 on the route, 1 perched on the corner of place n
const at={t:0,k:1,n:0},places=qa('.place');let path,len,box,stops=[],trip;
const point=t=>{const p=path.getPointAtLength(t);return[p.x/box.width*chart.clientWidth,p.y/box.height*chart.clientHeight]};
const perch=e=>[e.offsetLeft+e.offsetWidth*(e.offsetLeft+e.offsetWidth/2<chart.clientWidth/2?.86:.14),e.offsetTop+e.offsetHeight*.2];
function put(){const a=point(at.t),b=perch(places[at.n]),x=a[0]+(b[0]-a[0])*at.k,y=a[1]+(b[1]-a[1])*at.k;gsap.set(fly,{x:x-fly.offsetWidth/2,y:y-fly.offsetHeight*.6})}
function route(){
  const svg=qa('.way').find(s=>getComputedStyle(s).display!=='none');if(!svg)return;
  const part=len?at.t/len:0;path=svg.querySelector('path');len=path.getTotalLength();box=svg.viewBox.baseVal;
  stops=places.map(e=>{const X=e.offsetLeft+e.offsetWidth/2,Y=e.offsetTop+e.offsetHeight/2;let best=1e9,b=0;
    for(let i=0;i<=80;i++){const[x,y]=point(len*i/80),d=Math.hypot(x-X,y-Y);if(d<best){best=d;b=len*i/80}}return b});
  trip?.kill();at.t=part*len;put();
}
function go(i,slow){
  trip?.kill();const from=at.t,to=stops[i],gap=Math.abs(to-from)/len;if(still){at.t=to;at.n=i;at.k=1;put();return}
  if(i===at.n&&at.k===1)return;let lx=point(from)[0];
  const d=slow?3.4:.35+gap*1.1;trip=gsap.timeline({onUpdate(){put();
    const x=point(at.t)[0];if(Math.abs(x-lx)>1){gsap.set(fly,{scaleX:x<lx?-1:1});lx=x}
    const f=Math.floor(this.time()/.14)%2?'assets/book-down.webp':'assets/book-up.webp';if(!fly.src.endsWith(f))fly.src=f}});
  trip.to(at,{k:0,duration:.18,ease:'sine.in'}).set(at,{n:i}).to(at,{t:to,duration:d,ease:'sine.inOut'},.1).to(at,{k:1,duration:.3,ease:'sine.inOut'},'-=.2');
}
new ResizeObserver(route).observe(chart);
places.forEach((e,i)=>['pointerenter','focus'].forEach(n=>e.addEventListener(n,()=>go(i))));
// one flight on arrival shows what the dotted line is for
if(!still&&scrollY<5)setTimeout(()=>{if(!trip&&len&&scrollY<5)go(4,true)},1200);

/* 3. the book: the cover lifts a little under the mouse, and a click opens it */
const book=q('.shelf .book'),front=q('.front'),pages=['.sheet','.plate'];let up=false;
const shut=()=>{if(!up)return;up=false;gsap.to(front,{rotationY:0,duration:.25,overwrite:'auto',onComplete:()=>{if(scrollY<2&&!up)gsap.set(pages,{autoAlpha:0})}})};
if(window.openBook){
  book.addEventListener('click',()=>{if(scrollY<5){shut();openBook('projects')}});
  if(mouse){
    book.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse'||e.buttons||scrollY>1)return;up=true;gsap.set(pages,{autoAlpha:1});
      gsap.to(front,{rotationY:-21,transformPerspective:1700,transformOrigin:'6.5% 50%',duration:.4,ease:'power2.out',overwrite:'auto'})});
    book.addEventListener('pointerleave',shut);addEventListener('scroll',shut,{passive:true});
  }
}
})();
