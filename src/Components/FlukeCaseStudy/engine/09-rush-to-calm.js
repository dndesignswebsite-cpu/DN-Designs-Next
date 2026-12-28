/* eslint-disable */
export default function s09(env) {
const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
{
  const wrap=document.getElementById('rushwrap'),photo=wrap.parentNode.querySelector('.calmcan'),tile=document.getElementById('rush'),cv=tile.querySelector('canvas'),c=cv.getContext('2d');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const memo={};
  const RED=[240,48,58],LIME=[201,220,110];
  let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  const N=innerWidth<700?58:76,L=[];
  for(let i=0;i<N;i++)L.push({c:rnd()<.56?RED:LIME,o:(i+.5)/N,y:.04+.92*rnd(),w:rnd()<.13?2.6+1.8*rnd():.6+.9*rnd(),a:.35+.6*rnd(),f:[3+3*rnd(),7+5*rnd(),15+9*rnd()],h:[rnd()*6.3,rnd()*6.3,rnd()*6.3,rnd()*6.3,rnd()*6.3],s:rnd()<.5?-1:1,m:.55+.75*rnd()});
  let W=0,H=0,D=1,top=0,p=0,goal=0,T=0,B=0,last=0,seen=false,raf=0,mx=-1,my=0,slow=0,cap=1.5,dist=0,lx=0,ly=0;
  const sm=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v);};
  function size(){W=tile.clientWidth;H=tile.clientHeight;D=Math.min(cap,devicePixelRatio||1);if(!W||!H)return;cv.width=W*D;cv.height=H*D;top=Math.max(16,(VH()-H)/2);tile.style.setProperty('--st',top+'px');photo.style.setProperty('--st2',Math.max(16,top+H-photo.offsetHeight+0)+'px');word();read();if(still)frame(0);}
  let map=null,mw=0,mh=0;
  function word(){mw=Math.round(W);mh=Math.round(H);const o=document.createElement('canvas');o.width=mw;o.height=mh;const x=o.getContext('2d',{willReadFrequently:true});
    let f=mw*.30;x.font='800 '+f+'px Inter,Arial,sans-serif';f*=mw*.80/x.measureText('CALM.').width;x.font='800 '+f+'px Inter,Arial,sans-serif';x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#fff';x.filter='blur(1.2px)';
    x.fillText('CALM.',mw/2,mh*.5+f*.364);const d=x.getImageData(0,0,mw,mh).data;map=new Uint8Array(mw*mh);for(let i=0;i<map.length;i++)map[i]=d[i*4+3];}
  function read(){const r=wrap.getBoundingClientRect(),room=r.height-H;goal=Math.min(1,Math.max(0,(top-r.top)/(room*.9)));}
  function frame(now){
    const dt=Math.min(.05,(now-last)/1000||0);last=now;
    /* slow device: drop the canvas to 1x once */
    if(!still&&cap>1){slow=dt>.026?slow+1:Math.max(0,slow-2);if(slow>45){cap=1;size();}}
    p=still?goal:p+(goal-p)*(1-Math.exp(-dt*8));
    const order=sm(.10,.60,p),chaos=Math.pow(1-order,1.25),cut=sm(.60,.93,p);
    if(!still){T+=dt*(.14+2.3*chaos);B+=dt;dist*=Math.exp(-dt*1.7);}
    c.setTransform(D,0,0,D,0,0);c.globalCompositeOperation='source-over';c.fillStyle='#050505';c.fillRect(0,0,W,H);
    c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';
    const fineM=Math.min(300,Math.round(W/3.2)),M=cut>.002?fineM:(W<500?46:76),sp=H*.90/N,br=still?0:Math.sin(B*.8);
    const px=new Float32Array(M+1),py=new Float32Array(M+1),pw=new Float32Array(M+1);
    let grad=null;
    if(cut>.002){grad=c.createLinearGradient(W*.08,0,W*.92,0);grad.addColorStop(0,'rgb('+RED+')');grad.addColorStop(.40,'#f7836c');grad.addColorStop(.56,'#f6dcae');grad.addColorStop(.72,'#dbe592');grad.addColorStop(1,'rgb('+LIME+')');}
    for(const l of L){
      const amp=chaos*l.m,hf=chaos*chaos,home=(l.o*.90+.05)*H,row=Math.min(mh-1,Math.max(0,Math.round(home)))*mw;let ink=0;
      for(let j=0;j<=M;j++){
        const u=-.06+1.12*j/M,h=l.h,f=l.f;let x=u*W,y=home;
        if(chaos>.0005){
          const n1=Math.sin(u*f[0]+h[0]+T*.9*l.s)+.62*Math.sin(u*f[1]+h[1]-T*1.5)+.42*hf*Math.sin(u*f[2]+h[2]+T*3.1*l.s);
          const n2=Math.sin(u*f[0]*1.3+h[3]-T*.8)+.7*Math.sin(u*f[1]*.9+h[4]+T*1.2*l.s);
          y=(l.y+(l.o*.90+.05-l.y)*order)*H+n1*amp*H*.17;x+=n2*amp*W*.115;
        }
        y+=Math.sin(u*3.1+l.o*2.4+T*.6)*H*.026*(1-cut)*order;
        y+=(Math.sin(u*Math.PI*1.15+l.o*1.5-B*.42)*(.0075+.0045*br))*H*order;
        if(dist>.01&&mx>=0){const g=(x-mx)/(W*.10),g2=(y-my)/(H*.24);y+=Math.exp(-g*g-g2*g2)*dist*H*.045*Math.sin(u*40+l.o*9+B*8);}
        const t=map&&x>=0&&x<mw?map[row+(x|0)]/255:0;
        px[j]=x;py[j]=y;pw[j]=t;if(t>ink)ink=t;
      }
      const flick=still?1:1-.35*hf*(.5+.5*Math.sin(T*9+l.h[2])),a=l.a*flick,k=l.c.join(','),fade=1-.86*cut;
      c.beginPath();c.moveTo(px[0],py[0]);
      for(let j=1;j<M;j++)c.quadraticCurveTo(px[j],py[j],(px[j]+px[j+1])/2,(py[j]+py[j+1])/2);
      if(cut<.6){c.strokeStyle='rgba('+k+','+(.075*a*(1-cut/.6))+')';c.lineWidth=l.w*7;c.stroke();}
      c.strokeStyle='rgba('+k+','+(.80*a*fade)+')';c.lineWidth=l.w+(.8-l.w)*cut;c.stroke();
      if(l.w>2.4&&cut<.99){c.strokeStyle='rgba(255,240,225,'+(.42*a*(1-cut))+')';c.lineWidth=l.w*.32;c.stroke();}
      /* engraving: the same line swells where it crosses a letter */
      if(cut>.002&&ink>.05){
        const mxw=sp*.70;c.fillStyle=grad;c.globalAlpha=Math.min(1,cut*1.25);c.beginPath();let on=false,s0=0;
        for(let j=0;j<=M;j++){
          const reach=Math.min(1,Math.max(0,cut*1.9-(px[j]/W)*.9)),w=mxw*pw[j]*reach*reach*(3-2*reach);
          if(w>.25&&!on){on=true;s0=j;}
          if(on&&(w<=.25||j===M)){
            for(let q=s0;q<j;q++){const e=Math.min(1,Math.max(0,cut*1.9-(px[q]/W)*.9)),z=mxw*pw[q]*e*e*(3-2*e)/2;q===s0?c.moveTo(px[q],py[q]-z):c.lineTo(px[q],py[q]-z);}
            for(let q=j-1;q>=s0;q--){const e=Math.min(1,Math.max(0,cut*1.9-(px[q]/W)*.9)),z=mxw*pw[q]*e*e*(3-2*e)/2;c.lineTo(px[q],py[q]+z);}
            c.closePath();on=false;
          }
        }
        c.fill();c.globalAlpha=1;
      }
    }
    const v=(k,x)=>{if(memo[k]!==x){memo[k]=x;tile.style.setProperty(k,x);}},ro=1-sm(.10,.40,p),q=still?0:ro,calm=sm(.45,.95,p);
    v('--ro',ro.toFixed(3));v('--rb',((1-ro)*9).toFixed(1)+'px');v('--rs',(1+(1-ro)*.10).toFixed(3));
    v('--rx',(Math.sin(T*17)*3.2*q).toFixed(1)+'px');v('--ry',(Math.sin(T*23+1)*2.4*q).toFixed(1)+'px');
    v('--gx',((5+4*Math.sin(T*11))*W/900).toFixed(1)+'px');v('--gy',(Math.sin(T*13+2)*3*W/900).toFixed(1)+'px');
    const cp=calm.toFixed(2);if(memo.cp!==cp){memo.cp=cp;photo.style.setProperty('--cp',cp);}
    v('--a1',(1-sm(.46,.64,p)).toFixed(3));v('--a2',sm(.80,.95,p).toFixed(3));
    if(seen&&!still)raf=requestAnimationFrame(frame);else raf=0;
  }
  new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen)read();if(seen&&!raf&&!still){last=performance.now();raf=requestAnimationFrame(frame);}},{rootMargin:'15% 0px'}).observe(tile);
  addEventListener('scroll',()=>{if(!seen&&!still)return;read();if(still)frame(0);},{passive:true});
  new ResizeObserver(size).observe(tile);addEventListener('resize',size);
  /* the lines ripple when the pointer rushes across them, then settle again */
  tile.addEventListener('pointermove',e=>{const r=tile.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;dist=Math.min(1,dist+Math.hypot(x-lx,y-ly)/W*.9);mx=x;my=y;lx=x;ly=y;},{passive:true});
  tile.addEventListener('pointerenter',e=>{const r=tile.getBoundingClientRect();lx=e.clientX-r.left;ly=e.clientY-r.top;});
  size();if(document.fonts&&document.fonts.load)document.fonts.load('800 80px Inter','CALM.').then(()=>{word();if(still)frame(0);}).catch(()=>{});
}
}
