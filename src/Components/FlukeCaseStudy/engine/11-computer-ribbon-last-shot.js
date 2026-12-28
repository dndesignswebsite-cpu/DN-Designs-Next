/* eslint-disable */
import { asset } from '../assets';

export default function s11(env) {
const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
{
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* videos play only while seen */
  const io=new IntersectionObserver(x=>x.forEach(e=>{e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause();}),{threshold:.2});
  document.querySelectorAll('.dr video,.logo video').forEach(v=>{if(!still)io.observe(v);});
  /* last shot */
  { const b=document.getElementById('brk'),v=b.querySelector('video');
    b.addEventListener('click',()=>{v.currentTime=0;v.play().then(()=>b.classList.add('go')).catch(()=>{});});
    v.addEventListener('ended',()=>b.classList.remove('go')); }
  /* the real can: studio light rendered once, the print sheet wrapped on it live, so it turns smoothly and stays sharp */
  const load=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.crossOrigin='anonymous';i.src=u;});
  const IMG={};const once=u=>IMG[u]||(IMG[u]=load(u));
  async function Can(){
    const [w,b,l0,l1]=await Promise.all(['can3_white.webp','can3_black.webp','label_wm_s.webp','label_ga_s.webp'].map(asset).map(once));
    const cv=document.createElement('canvas');cv.width=w.width;cv.height=w.height;const g=cv.getContext('webgl',{premultipliedAlpha:false,preserveDrawingBuffer:true});if(!g)return null;
    const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o;},P=g.createProgram();
    g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}'));
    g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision highp float;varying vec2 q;uniform sampler2D W,B,L0,L1;uniform float rot,mixf,asp;
      vec3 lin(vec3 c){return pow(c,vec3(2.2));}
      vec3 lab(sampler2D L,vec2 uv){vec3 s=vec3(0.);for(int i=0;i<4;i++){s+=texture2D(L,uv+vec2(float(i)-1.5,0.)*.00016).rgb;}return s*.25;}
      void main(){vec2 t=vec2(q.x*.5+.5,.5-q.y*.5);vec4 w=texture2D(W,t),b=texture2D(B,t);
        vec3 C=vec3(0.,-64.,19.5),f=normalize(vec3(0.,0.,6.45)-C),r=vec3(1.,0.,0.),u=cross(r,f);float k=18./151.;
        vec3 d=normalize(f+r*q.x*k*asp+u*q.y*k);float R=2.556,a=dot(d.xy,d.xy),h=dot(C.xy,d.xy),D=h*h-a*(dot(C.xy,C.xy)-R*R);vec3 c=vec3(1.);
        if(D>0.){vec3 X=C+d*((-h-sqrt(D))/a);float U=fract(.7270+atan(X.y,X.x)/6.2831853+rot),V=1.-(.07654*X.z-.0037);if(V>0.&&V<1.)c=mix(lab(L0,vec2(U,V)),lab(L1,vec2(U,V)),mixf);}
        vec3 wl=vec3(1.)-pow(clamp(1.-w.rgb*1.24,0.,1.),vec3(1.65)),bl=b.rgb*.95;float body=smoothstep(.10,.28,max(w.g-b.g,0.));vec3 o=mix(b.rgb*1.12,pow(mix(lin(bl),lin(wl),lin(c)),vec3(1./2.2)),body);gl_FragColor=vec4(o,w.a);}`));
    g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS)){console.log(g.getProgramInfoLog(P));return null;}g.useProgram(P);
    g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
    [w,b,l0,l1].forEach((m,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,m);[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T].forEach(k=>g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE));g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.uniform1i(g.getUniformLocation(P,['W','B','L0','L1'][i]),i);});
    g.uniform1f(g.getUniformLocation(P,'asp'),cv.width/cv.height);const ur=g.getUniformLocation(P,'rot'),um=g.getUniformLocation(P,'mixf');
    return (rot,mx)=>{g.uniform1f(ur,rot);g.uniform1f(um,mx||0);g.drawArrays(g.TRIANGLES,0,3);return cv;};
  }
  /* front of the can sits here inside its picture (fractions) */
  const BX=.122,BW=.756,BY=.045,BH=.899;
  const shadow=(c,x,y,w,a)=>{c.save();c.translate(x,y);c.scale(1,.13);const g=c.createRadialGradient(0,0,0,0,0,w);g.addColorStop(0,'rgba(30,14,8,'+a+')');g.addColorStop(.45,'rgba(30,14,8,'+a*.55+')');g.addColorStop(1,'rgba(30,14,8,0)');c.fillStyle=g;c.fillRect(-w,-w,w*2,w*2);c.restore();};
  const near=(el,fn)=>{const o=new IntersectionObserver(x=>{if(x[0].isIntersecting){o.disconnect();fn();}},{rootMargin:'150% 0px'});o.observe(el);};
  /* 11: the tube warms up, shows the logo, then types the site's headline */
  { const box=document.getElementById('crtw'),z=box.querySelector('.crtz'),cv=z.querySelector('canvas'),c=cv.getContext('2d'),W=1212,H=970,TX=['A mind on','is always','charged.'],N=TX.join('').length;let lg=null,st=null,p=0,goal=0,run=false,seen=false,t0=0;
    const cl=(v,a,b)=>Math.min(1,Math.max(0,(v-a)/(b-a))),e3=t=>1-Math.pow(1-t,3);
    function draw(now){const on=e3(cl(p,.02,.10)),ty=cl(p,.30,.50),so=e3(cl(p,.55,.62)),sy=cl(p,.62,1),sw=cl(p,.26,.30);c.setTransform(1,0,0,1,0,0);c.fillStyle='#0a0a0c';c.fillRect(0,0,W,H);
      if(on>0){const h=Math.max(6,H*Math.pow(on,2.2)),w=W*Math.min(1,on*2.4);c.save();c.beginPath();c.rect((W-w)/2,(H-h)/2,w,h);c.clip();
        if(sw<1&&lg){c.globalAlpha=1;c.drawImage(lg,0,0,W,H);}
        if(sw>0){c.globalAlpha=sw;const g=c.createLinearGradient(0,0,W,H*.5);g.addColorStop(0,'#F15C4C');g.addColorStop(.4,'#F7894A');g.addColorStop(.74,'#FBC849');g.addColorStop(1,'#CFDD4C');c.fillStyle=g;c.fillRect(0,0,W,H);
          c.fillStyle='#0c0c0c';c.font='900 208px Inter,sans-serif';if('letterSpacing' in c)c.letterSpacing='-11px';c.textBaseline='alphabetic';let k=Math.round(ty*N),x=78,y=300;for(const l of TX){const s=l.slice(0,k);c.fillText(s,72,y);x=72+c.measureText(s).width+(s?14:6);if(k<=l.length){break;}k-=l.length;y+=214;}
          if(ty<1||Math.floor(now/480)%2){c.fillStyle='#fff';c.fillRect(x,y-152,88,156);}
          c.fillStyle='#0c0c0c';c.font='500 34px Inter,sans-serif';if('letterSpacing' in c)c.letterSpacing='0px';c.fillText('flukeenergy.in',78,H-62);}
        if(so>0&&st){c.globalAlpha=1;const sh=st.height*W/st.width,top=H*(1-so);c.fillStyle='#1b1b1b';c.fillRect(0,top,W,64);c.fillStyle='#fff';c.fillRect(0,top+64,W,H);c.save();c.beginPath();c.rect(0,top+64,W,H);c.clip();c.drawImage(st,0,top+64-(sh-(H-64))*sy*sy*(3-2*sy),W,sh);c.restore();
          c.fillStyle='#3a3a3a';c.fillRect(150,top+13,W-300,38);c.fillStyle='#fff';c.font='500 24px Inter,sans-serif';if('letterSpacing' in c)c.letterSpacing='0px';c.textBaseline='middle';c.textAlign='center';c.fillText('flukeenergy.in',W/2,top+33);c.textAlign='left';c.textBaseline='alphabetic';['#F15C4C','#FBC449','#C8DB4B'].forEach((k,i)=>{c.fillStyle=k;c.beginPath();c.arc(42+i*32,top+32,9,0,7);c.fill();});}
        c.globalAlpha=1;if(on<1){c.fillStyle='rgba(255,255,255,'+(1-on)*.9+')';c.fillRect(0,0,W,H);}c.restore();
        c.fillStyle='rgba(0,0,0,.13)';for(let y=(now*.02)%6-6;y<H;y+=6)c.fillRect(0,y,W,2.4);const b=((now*.07)%(H*1.6))-H*.3,g2=c.createLinearGradient(0,b,0,b+H*.3);g2.addColorStop(0,'rgba(255,255,255,0)');g2.addColorStop(.5,'rgba(255,255,255,.05)');g2.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g2;c.fillRect(0,b,W,H*.3);}
      const v=c.createRadialGradient(W/2,H/2,H*.42,W/2,H/2,H*.86);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.5)');c.fillStyle=v;c.fillRect(0,0,W,H);
      const m=innerWidth<800,o=cl(p,.50,.72),q=o*o*(3-2*o);z.style.setProperty('--z',((m?1.16:1.62)+(1-(m?1.16:1.62))*q).toFixed(4));}
    const read=()=>{const r=box.getBoundingClientRect(),h=box.firstElementChild.clientHeight;goal=still?1:Math.min(1,Math.max(0,((VH()-h)/2-r.top)/Math.max(1,r.height-h)));};
    let ln=0,ld=0;const step=n=>{read();const dt=Math.min(60,n-ln)||16;ln=n;p+=(goal-p)*(still?1:1-Math.exp(-dt/110));if(Math.abs(goal-p)>.0004||n-ld>46){ld=n;draw(n);}if(seen&&!still)requestAnimationFrame(step);else run=false;};
    near(box,async()=>{lg=await once(asset('crt_logo.webp'));once(asset('site_home_s.webp')).then(i=>st=i);draw(0);new IntersectionObserver(x=>{seen=x[0].isIntersecting;if(seen&&!run){run=true;requestAnimationFrame(step);}}).observe(box);}); }
  /* back panel */
  { const box=document.getElementById('rib'),cv=box.querySelector('canvas'),c=cv.getContext('2d'),T=[...box.querySelectorAll('.ribt')],tmp=document.createElement('canvas'),tc=tmp.getContext('2d');
    let can=null,rb=null,W=0,H=0,D=1,p=0,goal=0,run=false,cur=-2;
    const read=()=>{const r=box.getBoundingClientRect();goal=Math.min(1,Math.max(0,-r.top/(r.height-VH())));};
    const size=()=>{W=cv.clientWidth;H=cv.clientHeight;D=Math.min(1.5,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;read();p=goal;draw();};
    function draw(){ if(!can||!rb||!W)return;const m=W<800,rw=m?W*1.3:Math.min(W*.56,H*1.02),rh=rw*rb.height/rb.width,rx=(W-rw)/2,y0=H*(m?.10:.16),y1=H*(m?.74:.90)-rh,ry=y0+(y1-y0)*p;
      const vis=H*(m?.50:.74),ih=vis/BH,iw=ih*620/1400,cx=(W-iw)/2,cy=(m?H*.12:(H-vis)/2)-ih*BY;
      c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);c.imageSmoothingQuality='high';c.drawImage(rb,rx,ry,rw,rh);
      shadow(c,W/2+iw*.06,cy+ih*(BY+BH)-2,iw*.95,.42);
      const f=can(.028-p*1.0,0);const S=D;tmp.width=Math.ceil(iw*S);tmp.height=Math.ceil(ih*S);tc.imageSmoothingQuality='high';tc.setTransform(S,0,0,S,0,0);tc.drawImage(f,0,0,iw,ih);
      /* second and fourth fold pass in front: coloured light lying on the can */
      tc.globalCompositeOperation='multiply';[[.252,.463],[.697,1]].forEach(([a,b])=>{tc.save();tc.beginPath();tc.rect(0,ry+a*rh-cy,iw,(b-a)*rh);tc.clip();tc.drawImage(rb,rx-cx,ry-cy,rw,rh);tc.restore();});
      tc.globalCompositeOperation='destination-in';tc.drawImage(f,0,0,iw,ih);tc.globalCompositeOperation='source-over';
      c.drawImage(tmp,cx,cy,iw,ih);
      const n=p<.05?-1:Math.min(3,Math.floor((p-.05)/.235));if(n!==cur){cur=n;T.forEach((e,i)=>{e.classList.toggle('on',i===n);e.classList.toggle('off',i<n);});}
    }
    let ln=0;const step=n=>{const dt=Math.min(60,n-ln)||16;ln=n;p+=(goal-p)*(still?1:1-Math.exp(-dt/110));if(Math.abs(goal-p)<.0003)p=goal;draw();if(p!==goal)requestAnimationFrame(step);else run=false;};
    let near1=false;new IntersectionObserver(e=>{near1=e[e.length-1].isIntersecting;if(near1)kick();},{rootMargin:'30% 0px'}).observe(box);const kick=()=>{if(!near1)return;read();if(!run&&p!==goal){run=true;ln=performance.now();requestAnimationFrame(step);}};
    addEventListener('scroll',kick,{passive:true});new ResizeObserver(size).observe(cv);
    near(box,async()=>{rb=await once(asset('rib.webp'));can=await Can();size();}); }
}
}
