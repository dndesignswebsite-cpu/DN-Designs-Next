/* eslint-disable */
export default function s08(env) {
const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
{
  if(!matchMedia('(hover:hover)').matches){
    const L=[...document.querySelectorAll('.voice p')];let t=false;
    const f=()=>{t=false;const m=VH()/2;let best=null,bd=1e9;for(const p of L){const r=p.getBoundingClientRect();const d=Math.abs(r.top+r.height/2-m);if(d<bd){bd=d;best=p;}}
      L.forEach(p=>p.classList.toggle('lit',p===best&&bd<VH()*.3));};
    addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(f);}},{passive:true});f();
  }
}
}
