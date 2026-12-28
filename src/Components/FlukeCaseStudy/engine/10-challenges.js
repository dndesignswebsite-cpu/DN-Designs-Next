/* eslint-disable */
import { asset } from '../assets';

export default function s10(env) {
const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
{ /* 04 challenges, drawn by the graphics card: two pictures, one glide. No stops, so it never feels stuck. */
  const wrap=document.getElementById('chwrap'),tile=document.getElementById('chst'),cv=tile.querySelector('canvas');
  const cap=document.getElementById('chcap'),dots=[...tile.querySelectorAll('.chdots i')];
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T=['The name said "luck"','Calm looks boring','A logo that looked broken','Two loud flavours','Gen-Z cringe'];
  /* scroll 0..1, centre x, centre y, visible width (0 = close-up), roll, black ink, red ink */
  const K=[[0,.50,.50,1,0,.10,.13],[.16,.42,.505,.74,1.2,.67,.15],[.32,.301,.505,0,3,.67,.338],[.45,.357,.535,0,3,.67,.392],[.58,.409,.495,0,3,.67,.456],[.71,.477,.530,0,3,.67,.502],[.84,.530,.480,0,2.4,.67,.588],[1,.45,.49,.74,0,.67,.67]];
  /* smooth curve through the points, without overshoot */
  const col=j=>K.map(k=>k[j]),X=col(0),slopes=Y=>{const n=Y.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((Y[i+1]-Y[i])/(X[i+1]-X[i]));m.push(0);for(let i=1;i<n-1;i++)m.push(d[i-1]*d[i]<=0?0:2/(1/d[i-1]+1/d[i]));m.push(0);return m;};
  let C=null;const curves=z=>{C=[1,2,3,4,5,6].map(j=>{const Y=col(j).map(v=>j===3&&!v?z:v);return[Y,slopes(Y)];});};
  const at=p=>{let i=0;while(i<X.length-2&&p>X[i+1])i++;const h=X[i+1]-X[i],t=(p-X[i])/h,a=t*t*(3-2*t);return C.map(([Y,m])=>Y[i]*(1-a)+Y[i+1]*a+h*(t*(1-t)*(1-t)*m[i]-t*t*(1-t)*m[i+1]));};
  const g=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});let U=null,ready=false,asked=false;
  if(!g)tile.style.background='#0b3f2a url("'+asset('chal_desk_s.webp')+'") 50% 50%/cover';
  else{
    const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o;},P=g.createProgram();
    g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}'));
    g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision highp float;varying vec2 q;uniform sampler2D A,B;uniform vec4 c;uniform vec4 d;
      void main(){vec2 s=vec2(q.x,-q.y*c.w)*.5*c.z;vec2 u=vec2(c.x+d.x*s.x+d.y*s.y,c.y+(d.x*s.y-d.y*s.x)*1.5);
        vec3 o=texture2D(A,u).rgb;vec2 i=texture2D(B,u).rg;float k=u.x-.0733*(u.y-.5);
        o*=mix(vec3(1.),vec3(.15,.155,.22),i.r*(1.-smoothstep(d.z-.004,d.z,k)));
        o*=mix(vec3(1.),vec3(.75,.20,.25),i.g*(1.-smoothstep(d.w-.004,d.w,k)));gl_FragColor=vec4(o,1.);}`));
    g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
    const l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
    ['A','B'].forEach((n,i)=>g.uniform1i(g.getUniformLocation(P,n),i));U={c:g.getUniformLocation(P,'c'),d:g.getUniformLocation(P,'d')};
  }
  const ask=async()=>{if(asked||!g)return;asked=true;const im=await Promise.all(['chal_desk_s','chal_inks'].map(async n=>{const i=new Image();i.crossOrigin='anonymous';i.src=asset(n+'.webp');await i.decode();return window.createImageBitmap?createImageBitmap(i):i;}));
    im.forEach((m,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,m);[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T].forEach(k=>g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE));g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);m.close&&m.close();});ready=true;dirty=true;kick();};
  let W=0,H=0,top=0,goal=0,p=0,last=0,raf=0,seen=false,dirty=true,cur=-2;
  const size=()=>{W=tile.clientWidth;H=tile.clientHeight;if(!W||!H)return;const D=Math.min(1.5,devicePixelRatio||1),w=Math.round(W*D),h=Math.round(H*D);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}if(g)g.viewport(0,0,w,h);
    top=Math.max(16,(VH()-H)/2);tile.style.setProperty('--st',top+'px');curves(W/H<1.2?.25:.31);read();dirty=true;kick();};
  const read=()=>{const r=wrap.getBoundingClientRect();goal=still?1:Math.min(1,Math.max(0,(top-r.top)/Math.max(1,(r.height-H)*.98)));};
  function draw(){
    if(!ready||!W)return;let [x,y,vis,rot,ink,red]=at(p);const ar=W/H;vis=Math.min(vis,.6667*ar,1);const vh=vis*1.5/ar,pad=1+Math.abs(rot)*.02;
    x=Math.min(1-vis*pad/2,Math.max(vis*pad/2,x));y=Math.min(1-vh*pad/2,Math.max(vh*pad/2,y));if(vis*pad>1)x=.5;if(vh*pad>1)y=.5;
    const a=rot*Math.PI/180;g.uniform4f(U.c,x,y,vis,1/ar);g.uniform4f(U.d,Math.cos(a),Math.sin(a),ink>=.665?1.2:ink,red>=.665?1.2:red<=.135?-1:red);g.drawArrays(g.TRIANGLES,0,3);
    let n=-1;[.27,.385,.515,.645,.775,.90].forEach((v,i)=>{if(p>=v)n=i;});
    if(n!==cur){cur=n;const on=n>=0&&n<5;cap.classList.toggle('on',on);if(on){cap.children[0].textContent='0'+(n+1);cap.children[1].textContent=T[n];}dots.forEach((d,i)=>d.classList.toggle('on',i<=n));}
  }
  function frame(now){raf=0;const dt=Math.min(.05,(now-last)/1000||.016);last=now;const d=goal-p;p=still||Math.abs(d)<.0002?goal:p+d*(1-Math.exp(-dt*11));if(d||dirty){dirty=false;draw();}if(seen&&p!==goal)kick();}
  const kick=()=>{if(!raf)raf=requestAnimationFrame(frame);};
  new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen){last=performance.now();read();kick();}}).observe(wrap);
  new IntersectionObserver(e=>{if(e[e.length-1].isIntersecting)ask();},{rootMargin:'200% 0px'}).observe(wrap);
  addEventListener('scroll',()=>{if(seen){read();if(!raf)last=performance.now();kick();}},{passive:true});
  new ResizeObserver(size).observe(tile);addEventListener('resize',size);size();
}
}
