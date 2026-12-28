/* eslint-disable */
export default function s05(env) {
const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
{
  const els=[...document.querySelectorAll('[data-p]')];
  const noise=document.getElementById('noise');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}},{threshold:.2});
  document.querySelectorAll('[data-in]').forEach(el=>io.observe(el));
  /* one engine for the whole page: only what is on screen is measured, all reads first, then all writes, and only real changes */
  const on=new Map(),nav=document.querySelector('.cs-nav'),hero=document.getElementById('hero');
  const add=(el,fn)=>{const o={el,fn,last:null};watch.observe(el);items.set(el,o);};
  const items=new Map(),watch=new IntersectionObserver(es=>{for(const e of es){const o=items.get(e.target);if(e.isIntersecting)on.set(e.target,o);else if(on.delete(e.target)){const r=e.boundingClientRect;put(o,r,VH());}}ask();},{rootMargin:'12% 0px'});
  const put=(o,r,vh)=>{const v=o.fn(r,vh);if(v!==o.last){o.last=v;o.set(v);}};
  const cl=x=>Math.min(1,Math.max(0,x));
  for(const el of els){add(el,(r,vh)=>cl((vh-r.top)/(vh+r.height)).toFixed(4));items.get(el).set=v=>el.style.setProperty('--p',v);}
  const lights=[...document.querySelectorAll('.light')];
  for(const el of lights){if(el.classList.contains('pw')){add(el,()=>1);items.get(el).set=()=>{};continue;}const a=document.createElement('i'),b=document.createElement('i');a.className=b.className='cur';el.append(a,b);
    add(el,(r,vh)=>reduce?0:(1-cl((vh-r.top)/(vh*.7))).toFixed(4));items.get(el).set=v=>{a.style.transform=b.style.transform='scaleX('+v+')';};}
  for(const el of document.querySelectorAll('.sec,.dk')){const l=document.createElement('i');l.className='lamp';el.prepend(l);if(items.has(el))continue;add(el,(r,vh)=>cl((vh-r.top)/(vh*.6)).toFixed(3));items.get(el).set=v=>{l.style.opacity=v;};}
  let tick=false,dark=null;
  function upd(){tick=false;const vh=VH(),R=[];for(const o of on.values())R.push([o,o.el.getBoundingClientRect()]);const hb=hero.getBoundingClientRect().bottom;
    let k=hb>28;for(const [o,r] of R)if(o.el.classList.contains('light')&&r.top<28&&r.bottom>28)k=true;
    for(const [o,r] of R)put(o,r,vh);if(k!==dark){dark=k;nav.classList.toggle('ink',k);}}
  const ask=()=>{if(!tick){tick=true;requestAnimationFrame(upd);}};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);ask();
  /* endless CSS animations rest while they are off screen */
  const rest=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('idle',!e.isIntersecting)));
  document.querySelectorAll('.tfb,.phones,.hero,.noise').forEach(e=>rest.observe(e));
}
}
