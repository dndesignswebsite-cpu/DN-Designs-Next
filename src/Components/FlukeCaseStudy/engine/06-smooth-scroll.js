// /* eslint-disable */
// export default function s06(env) {
// const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
// {
//   const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

//   let lenis=null;
//   function syncLenis(){
//     const locked=document.body.classList.contains('locked');
//     if(!window.Lenis||reduce) return;
//     if(!locked&&!lenis){lenis=window.flukeScroll=new Lenis({lerp:.08,wheelMultiplier:1,smoothWheel:true});const raf=t=>{lenis&&lenis.raf(t);requestAnimationFrame(raf);};requestAnimationFrame(raf);}
//     if(lenis){locked?lenis.stop():lenis.start();}
//   }
//   new MutationObserver(syncLenis).observe(document.body,{attributes:true,attributeFilter:['class']});
//   syncLenis();
//   env.onDispose(()=>{lenis&&lenis.destroy();lenis=null;delete window.flukeScroll;});

//   /* cue-ball cursor with a little lag */
//   const cue=document.getElementById('cue');
//   if(matchMedia('(hover:hover)').matches&&!reduce){
//     let x=0,y=0,cx=0,cy=0,k=1,ck=1,run=false,first=true,last=0;
//     const loop=n=>{const e=1-Math.exp(-(Math.min(50,n-last)||16)/62);last=n;cx+=(x-cx)*e;cy+=(y-cy)*e;ck+=(k-ck)*e;cue.style.transform=`translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0) scale(${ck.toFixed(3)})`;
//       if(Math.abs(x-cx)+Math.abs(y-cy)>.2||Math.abs(k-ck)>.005)requestAnimationFrame(loop);else run=false;};
//     addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(first){first=false;cx=x;cy=y;cue.classList.add('on');}k=e.target.closest&&e.target.closest('.tile')?3.1:1;if(!run){run=true;last=performance.now();requestAnimationFrame(loop);}},{passive:true});
//     env.listen(document,'pointerleave',()=>{cue.classList.remove('on');first=true;});
//   }
// }
// }



/* eslint-disable */
export default function s06(env) {
const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* smooth scroll comes from the website's own Lenis, so the case study does not start another one */

  /* cue-ball cursor with a little lag */
  const cue=document.getElementById('cue');
  if(matchMedia('(hover:hover)').matches&&!reduce){
    let x=0,y=0,cx=0,cy=0,k=1,ck=1,run=false,first=true,last=0;
    const loop=n=>{const e=1-Math.exp(-(Math.min(50,n-last)||16)/62);last=n;cx+=(x-cx)*e;cy+=(y-cy)*e;ck+=(k-ck)*e;cue.style.transform=`translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0) scale(${ck.toFixed(3)})`;
      if(Math.abs(x-cx)+Math.abs(y-cy)>.2||Math.abs(k-ck)>.005)requestAnimationFrame(loop);else run=false;};
    addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(first){first=false;cx=x;cy=y;cue.classList.add('on');}k=e.target.closest&&e.target.closest('.tile')?3.1:1;if(!run){run=true;last=performance.now();requestAnimationFrame(loop);}},{passive:true});
    env.listen(document,'pointerleave',()=>{cue.classList.remove('on');first=true;});
  }
}
}