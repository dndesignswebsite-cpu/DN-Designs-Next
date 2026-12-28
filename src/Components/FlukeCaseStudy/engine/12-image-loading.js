/* eslint-disable */
export default function s12(env) {
const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
/* pictures: start loading about three screens before they are needed */
{ const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.loading='eager';}}),{rootMargin:'300% 0px'});document.querySelectorAll('img[loading=lazy]').forEach(i=>io.observe(i)); }
}
