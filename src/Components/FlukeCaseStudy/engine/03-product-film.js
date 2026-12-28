/* eslint-disable */
export default function s03(env) {
const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
{ /* plays only while on screen; sound only when asked */
  const f=document.getElementById('film'),v=f.querySelector('video'),b=f.querySelector('button');
  new IntersectionObserver(x=>{if(x[0].isIntersecting)v.play().catch(()=>{});else v.pause();},{threshold:.25}).observe(f);
  b.addEventListener('click',()=>{v.muted=!v.muted;b.textContent=v.muted?'Sound on':'Sound off';b.setAttribute('aria-pressed',String(!v.muted));v.play().catch(()=>{});});
}
}
