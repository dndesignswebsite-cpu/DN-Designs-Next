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

  /* Safari / iPhone: make the browser work out the sticky sections again, after the hero lets go and a few times while the page loads */
  const ua=navigator.userAgent;
  if(/AppleWebKit/.test(ua)&&!/Chrome|Chromium|Android/.test(ua)){
    const STICKY='.fluke-cs .bx .st,.fluke-cs .rushwrap .noise,.fluke-cs .rushwrap~.calmcan,.fluke-cs .chst,.fluke-cs .ribs,.fluke-cs .crts';
    const refresh=()=>{const els=document.querySelectorAll(STICKY);els.forEach(e=>{e.style.position='relative';});void document.body.offsetHeight;els.forEach(e=>{e.style.position='';});};
    let wasLocked=false;
    new MutationObserver(()=>{const locked=document.body.classList.contains('locked');if(wasLocked&&!locked)requestAnimationFrame(refresh);wasLocked=locked;}).observe(document.body,{attributes:true,attributeFilter:['class']});
    [500,1500,3000,6000,10000].forEach(ms=>setTimeout(refresh,ms));
    addEventListener('load',refresh);
  }

  /* temporary: open the page with ?debug at the end of the URL to see why sticky fails. Delete this block later. */
  if(location.search.includes('debug')){
    const box=document.createElement('pre');
    box.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:999999;max-height:45vh;overflow:auto;margin:0;padding:8px;background:rgba(0,0,0,.85);color:#0f0;font:10px/1.35 monospace;white-space:pre-wrap';
    document.body.appendChild(box);
    env.onDispose(()=>box.remove());
    const t0=Date.now();
    setInterval(()=>{
      const out=[Math.round((Date.now()-t0)/1000)+'s | '+navigator.userAgent.replace(/^Mozilla\/5\.0 /,''),'html: '+document.documentElement.className+' | body: '+document.body.className];
      for(const sel of ['.bx .st','.rushwrap .noise','.chst','.ribs','.crts']){
        const el=document.querySelector('.fluke-cs '+sel);if(!el)continue;
        out.push(sel+': '+getComputedStyle(el).position+', top '+Math.round(el.getBoundingClientRect().top)+', parent top '+Math.round(el.parentElement.getBoundingClientRect().top));
      }
      out.push('--- parents that can break sticky ---');
      for(let el=document.querySelector('.fluke-cs');el;el=el.parentElement){
        const c=getComputedStyle(el);
        if(c.overflowX!=='visible'||c.overflowY!=='visible'||c.transform!=='none'||c.contain!=='none')
          out.push(el.tagName+'.'+String(el.className).slice(0,40)+' overflow '+c.overflowX+'/'+c.overflowY+' transform '+(c.transform==='none'?'no':'yes')+' contain '+c.contain);
      }
      out.push('images waiting: '+[...document.images].filter(i=>!i.complete).length);
      box.textContent=out.join('\n');
    },1000);
  }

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