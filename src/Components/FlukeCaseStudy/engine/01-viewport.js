/* eslint-disable */
export default function s01(env) {
const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
/* phones: the address bar changes the window height during a scroll. Only a real change of width counts as a resize, and VH() is the height with the bar visible (100svh). */
{ let w=innerWidth,h=0;const touch=matchMedia('(hover:none)').matches;
  addEventListener('resize',e=>{if(touch&&innerWidth===w){e.stopImmediatePropagation();return;}w=innerWidth;h=0;});
  env.onDispose(()=>{delete window.VH;});
  window.VH=()=>h||(h=(document.getElementById('hero')||{}).clientHeight||innerHeight); }
}
