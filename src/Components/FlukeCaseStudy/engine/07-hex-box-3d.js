/* eslint-disable */
import { asset } from '../assets';

export default function s07(env) {
const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
const buildBox=()=>{
const S=0.01; /* 1 unit = 100 mm */
const VB={x:-15,y:-15,w:594,h:639.065};
const XS=[0,85,172,259,346,433,520], YT=150.688, YB=287.688, H=(YB-YT);
const LID=[[433,150.688],[389.5,75.344],[433,0],[520,0],[563.5,75.344],[520,150.688]];
const LIDB=[[433,287.688],[520,287.688],[563.5,363.033],[520,438.377],[433,438.377],[389.5,363.033]];
const INSIDE=(X,Y)=>[563.5-X,Y+468.377]; /* back of the top lid, mirrored so the inside print reads correctly */
const APO=75.344;
const uvOf=(X,Y)=>[(X-VB.x)/VB.w,1-(Y-VB.y)/VB.h];

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv=document.getElementById('bxc');
const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});renderer.setClearColor(0x000000,0);
let ratio=Math.min(1.5,Math.max(devicePixelRatio,1.25));renderer.setPixelRatio(ratio); /* a little above 1 so lids and small type stay smooth */
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
renderer.physicallyCorrectLights=true;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(32,1,0.05,100);

/* ---------- studio light ----------
   Each studio is a dark sphere with soft-edged light panels painted on it (panel = angle, width, height, edge softness, power).
   az 0 is the camera side, -90 is left, 90 is right, 180 is behind the pack. el is the height angle. */
const pmrem=new THREE.PMREMGenerator(renderer);
function studio(paint){
  const m=new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;
    float panel(float az,float el,float a0,float w,float e0,float h,float s){float x=abs(mod(az-a0+540.,360.)-180.);return (1.-smoothstep(w-s,w+s,x))*(1.-smoothstep(h-s,h+s,abs(el-e0)));}
    void main(){vec3 n=normalize(d);float az=degrees(atan(n.x,n.z)),el=degrees(asin(clamp(n.y,-1.,1.)));vec3 c=vec3(0.);
    ${paint}
    gl_FragColor=vec4(c,1.);
    #include <encodings_fragment>
    }`});
  const s=new THREE.Scene();s.add(new THREE.Mesh(new THREE.SphereGeometry(10,64,32),m));return pmrem.fromScene(s,0.012).texture;
}
/* the box: one big key from the left, a weak right side, a soft ceiling so the lids read as brushed metal */
const envBox=studio(`
  c+=vec3(.10,.10,.105)*(.45+.55*smoothstep(-40.,70.,el));
  c+=vec3(1.,.965,.92)*4.6*panel(az,el,-58.,24.,28.,38.,14.);
  c+=vec3(1.)*1.9*smoothstep(38.,88.,el);
  c+=vec3(.93,.97,1.)*2.6*panel(az,el,112.,9.,16.,46.,7.);
  c+=vec3(1.)*.34*panel(az,el,22.,46.,4.,34.,26.);`);
/* the can: a tall strip box at the left, black flags beside it, a thin rim from behind on the right, the flavour colour bouncing in from the backdrop */
const envCan=c=>studio(`
  vec3 f=vec3(${c.map(x=>x.toFixed(3)).join(',')});
  c+=vec3(.012);
  c+=f*.42*(1.-smoothstep(-70.,35.,el))*smoothstep(60.,170.,abs(az));
  c+=f*.09*(1.-smoothstep(-90.,20.,el));
  c+=vec3(1.,.985,.96)*17.*panel(az,el,-62.,5.5,8.,64.,4.5);
  c+=vec3(1.)*.13*panel(az,el,-22.,34.,20.,60.,30.);
  c+=vec3(1.)*15.*panel(az,el,158.,6.,10.,60.,4.);
  c+=mix(vec3(1.),f,.55)*3.2*panel(az,el,-152.,7.,0.,60.,6.);
  c+=vec3(1.)*2.6*panel(az,el,-30.,70.,74.,12.,10.);`);
scene.environment=envBox;
const envFl=[envCan([.95,.26,.19]),envCan([.60,.74,.14])];

/* ---------- backdrop: one full-screen sheet of colour that opens out of the black ---------- */
const bd={uD:{value:0},uM:{value:0},uA:{value:1.6},uC:{value:new THREE.Vector2(.56,.2)},uT:{value:0},uB:{value:0}};
{ const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:bd,
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader:`varying vec2 v;uniform float uD,uM,uA,uT,uB;uniform vec2 uC;
    /* four steps per flavour: light, colour, deep, black */
    vec3 ramp(float d,vec3 a,vec3 b,vec3 c){vec3 k=mix(a,b,smoothstep(0.,.46,d));k=mix(k,c,smoothstep(.34,.86,d));return mix(k,vec3(.008,.006,.006),smoothstep(.6,1.05,d));}
    float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    void main(){
      float open=mix(.22,1.,uD);                                   /* the pool of light grows as the can comes up */
      vec2 q=(v-uC)*vec2(mix(1.,min(uA,1.9),.55)*.74,1.02);float d=length(q)/open;
      vec3 wm=ramp(d,vec3(.86,.33,.25),vec3(.56,.105,.085),vec3(.17,.024,.026));
      vec3 ga=ramp(d,vec3(.62,.70,.23),vec3(.31,.385,.07),vec3(.078,.10,.018));
      float w=smoothstep(0.,1.,(uM*1.9-((1.-v.y)*-.55+(1.-v.x)*.35+.55))/.9);   /* green comes in from below, not as a flat fade */
      vec3 c=mix(wm,ga,uM<=0.?0.:uM>=1.?1.:w);
      c*=mix(.62,1.,smoothstep(-.06,.24,v.y));                      /* floor falls off again under the horizon */
      c*=1.+.16*exp(-pow((v.x-uC.x)*2.6,2.))*smoothstep(.1,.6,v.y); /* faint shaft behind the can */
      c*=1.-uT*.72*(1.-smoothstep(.0,.42,v.y));                     /* phones: quiet floor under the caption */
      float k=smoothstep(0.,.55,uD);
      vec2 g=(v-vec2(.5,.26))*vec2(min(uA,1.9)*.62,1.5);vec3 room=vec3(.012)+vec3(.105,.098,.092)*exp(-dot(g,g)*5.5);   /* before that: a black room with a faint pool under the box */
      c=mix(room,c,k)+(hash(gl_FragCoord.xy)-.5)/255.;
      gl_FragColor=vec4(c,max(k,uB));}`});
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;q.renderOrder=-10;q.name='backdrop';scene.add(q); }

/* ---------- surfaces ----------
   micro: a small tile of fine noise. Red/green tilt the surface a hair, blue varies the sheen: that is what makes a matte coat look like a coat. */
const micro=(()=>{const n=256,h=new Float32Array(n*n);let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
  for(let i=0;i<n*n;i++)h[i]=rnd();
  const blur=(a,k)=>{const b=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let s=0,c=0;for(let j=-k;j<=k;j++)for(let i=-k;i<=k;i++){s+=a[((y+j+n)%n)*n+(x+i+n)%n];c++;}b[y*n+x]=s/c;}return b;};
  const a=blur(h,1),b=blur(h,4),d=new Uint8Array(n*n*4),H=(x,y)=>{const i=((y+n)%n)*n+(x+n)%n;return a[i]*.6+b[i]*1.6;};
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4;d[i]=128+(H(x-1,y)-H(x+1,y))*330;d[i+1]=128+(H(x,y-1)-H(x,y+1))*330;d[i+2]=Math.max(0,Math.min(255,128+(b[y*n+x]-.5)*900));d[i+3]=255;}
  const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;})();
/* o: rep = how fine, amt = how deep, rmin = never shinier than this, ao = darken towards the floor of the box */
function skin(m,o){const u=m.userData.u={uMi:{value:micro},uRep:{value:new THREE.Vector2(o.rep[0],o.rep[1])},uAmt:{value:o.amt},uRmin:{value:o.rmin||0},uAo:{value:o.ao||0},uFold:foldU,uFoot:footU,uFlag:{value:o.flag||0}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vWY;\n#ifdef INSET\nattribute vec2 uvIn;uniform float uFold;\n#endif')
      .replace('#include <uv_vertex>','#include <uv_vertex>\n#ifdef INSET\nvUv=mix(uv,uvIn,uFold);\n#endif')
      .replace('#include <project_vertex>','#include <project_vertex>\nvWY=(modelMatrix*vec4(transformed,1.)).y;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vWY;uniform sampler2D uMi;uniform vec2 uRep;uniform float uAmt,uRmin,uAo;uniform vec2 uFoot;uniform float uFlag;')
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nvec3 mi=texture2D(uMi,vUv*uRep).xyz-.5;roughnessFactor=clamp(max(roughnessFactor,uRmin)+mi.z*.10,.04,1.);')
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 T=normalize(cross(normal,vec3(.03,1.,.02))),B=cross(normal,T);normal=normalize(normal+(T*mi.x+B*mi.y)*uAmt);\n/* black flags at both sides of the set: the edges of the can drop into shade, only the rim light draws them */\ndiffuseColor.rgb*=1.-uFlag*pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),1.7);}')
      .replace('#include <envmap_fragment>','#include <envmap_fragment>')
      .replace('#include <tonemapping_fragment>','gl_FragColor.rgb*=mix(1.,mix(.16,1.,smoothstep(-.72,.62,vWY)),uAo);\nif(vWY>.2||uFoot.x>.9)gl_FragColor.rgb*=mix(1.,mix(.10,1.,smoothstep(-.06,.52,gl_FragCoord.y/uFoot.y)),uFoot.x);\n#include <tonemapping_fragment>');};
  return m;}
const foldU={value:0},footU={value:new THREE.Vector2(0,900)}; /* foot: strength, canvas height in pixels */

/* light that casts the soft table shadow */
const key=new THREE.DirectionalLight(0xfff4e6,2.6);key.position.set(-3.4,4.6,2.6);key.castShadow=true;
key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-3;key.shadow.camera.right=3;key.shadow.camera.top=3;key.shadow.camera.bottom=-3;key.shadow.radius=9;key.shadow.bias=-0.0004;
scene.add(key);scene.add(new THREE.HemisphereLight(0xffffff,0x8d8a86,0.12));
const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.22}));floor.rotation.x=-Math.PI/2;floor.position.y=-H*S/2;floor.receiveShadow=true;scene.add(floor);

const loader=new THREE.TextureLoader();
env.onDispose(()=>{renderer.dispose();renderer.forceContextLoss();});
const aniso=renderer.capabilities.getMaxAnisotropy();
/* pictures are decoded off the main thread, so scrolling never waits for them */
function tex(url,cb,keep){const t=new THREE.Texture();t.encoding=THREE.sRGBEncoding;t.anisotropy=Math.min(8,aniso);const plain=()=>new THREE.ImageLoader().load(url,i=>{t.image=i;t.flipY=!keep;t.needsUpdate=true;dirty=3;cb&&cb();},undefined,()=>cb&&cb());
  if(!window.createImageBitmap){plain();return t;}
  fetch(url).then(r=>r.blob()).then(b=>createImageBitmap(b,keep?{}:{imageOrientation:'flipY'})).then(i=>{t.image=i;t.flipY=false;t.needsUpdate=true;dirty=3;cb&&cb();}).catch(plain);return t;}
let dirty=3;
let pending=3;const done=()=>{--pending;};
const boxTex=tex(asset('box_s.webp'),()=>{done();document.getElementById('bxload').style.opacity=0;});
const board=skin(new THREE.MeshStandardMaterial({color:0xefe9df,roughness:.92,defines:{STANDARD:'',USE_UV:''}}),{rep:[26,28],amt:.22,ao:1});
const print=skin(new THREE.MeshPhysicalMaterial({map:boxTex,roughness:.5,clearcoat:.22,clearcoatRoughness:.42,defines:{STANDARD:'',PHYSICAL:'',INSET:''}}),{rep:[26,28],amt:.16});

const THICK=.011,edge=skin(new THREE.MeshStandardMaterial({color:0xfbf8f2,roughness:.85,side:THREE.DoubleSide,defines:{STANDARD:'',USE_UV:''}}),{rep:[26,28],amt:.1});
/* a flat face from dieline points (X,Y in mm), local origin at (ox,oy), +y up */
function face(points,ox,oy,uvShift){
  const g=new THREE.BufferGeometry();
  const P=[],U=[],U2=[]; /* U2: the same picture pulled in 0.8 mm, so the pink cut line and blue fold line disappear once the sheet becomes a box */
  const mx=points.reduce((s,p)=>s+p[0],0)/points.length,my=points.reduce((s,p)=>s+p[1],0)/points.length,rx=Math.max(...points.map(p=>Math.abs(p[0]-mx))),ry=Math.max(...points.map(p=>Math.abs(p[1]-my))),kx=1-.95/rx,ky=1-.95/ry;
  const tri=THREE.ShapeUtils.triangulateShape(points.map(p=>new THREE.Vector2(p[0],-p[1])),[]);
  for(const t0 of tri){
    /* keep every triangle counter-clockwise in local x/y so the face points +z */
    const q=t0.map(i=>[(points[i][0]-ox)*S,(oy-points[i][1])*S]);
    const cr=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0]);
    const t=cr<0?[t0[0],t0[2],t0[1]]:t0;
    for(const i of t){const [X,Y]=points[i];P.push((X-ox)*S,(oy-Y)*S,0);const [X2,Y2]=uvShift?uvShift(X,Y):[X,Y];const [u,v]=uvOf(X2,Y2);U.push(u,v);
      const X3=mx+(X-mx)*kx,Y3=my+(Y-my)*ky,[X4,Y4]=uvShift?uvShift(X3,Y3):[X3,Y3],[u4,v4]=uvOf(X4,Y4);U2.push(u4,v4);}
  }
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('uvIn',new THREE.Float32BufferAttribute(U2,2));g.computeVertexNormals();return g;
}
function panelPair(points,ox,oy,backShift){
  const grp=new THREE.Group();
  const front=new THREE.Mesh(face(points,ox,oy),print);
  const backG=face(points,ox,oy,backShift);
  const back=new THREE.Mesh(backG,backShift?print:board);back.material=backShift?print:board;
  back.scale.z=-1;back.position.z=-THICK;  /* inner side, mirrored so it faces in */
  [front,back].forEach(m=>{m.castShadow=true;m.receiveShadow=true;grp.add(m);});
  if(!backShift){back.material=board;}
  /* the cut edge between the two sides */
  {const P=[],U=[],n=points.length,at=i=>[(points[i%n][0]-ox)*S,(oy-points[i%n][1])*S];
    for(let i=0;i<n;i++){const a=at(i),b=at(i+1);P.push(a[0],a[1],0,b[0],b[1],0,b[0],b[1],-THICK,a[0],a[1],0,b[0],b[1],-THICK,a[0],a[1],-THICK);U.push(0,0,1,0,1,.02,0,0,1,.02,0,.02);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.computeVertexNormals();
    const e=new THREE.Mesh(g,edge);e.receiveShadow=true;grp.add(e);}
  return grp;
}

/* build the hinge chain */
const C=new THREE.Group();scene.add(C);           /* turntable */
const G=new THREE.Group();C.add(G);               /* whole dieline */
const hinges=[];let parent=G;
for(let i=0;i<6;i++){
  const h=new THREE.Group();
  h.position.x=i?(XS[i]-XS[i-1])*S:0;
  parent.add(h);hinges.push(h);
  const rect=[[XS[i],YT],[XS[i+1],YT],[XS[i+1],YB],[XS[i],YB]];
  h.add(panelPair(rect,XS[i],YB));
  parent=h;
}
const p5=hinges[5];
const lidTop=new THREE.Group();lidTop.position.y=H*S+.002;p5.add(lidTop);
lidTop.add(panelPair(LID,433,YT,INSIDE));
const lidBot=new THREE.Group();lidBot.position.y=-.002;p5.add(lidBot);
lidBot.add(panelPair(LIDB,433,YB));

/* six cans for the rack, alternating flavours */
const labWm=tex(asset('label_wm_s.webp'),done), labGa=tex(asset('label_ga_s.webp'),done);
const metal=new THREE.MeshStandardMaterial({color:0xd7d9dd,metalness:1,roughness:.24});
const cans=new THREE.Group();C.add(cans);cans.visible=false;
const CR=0.265, CH=1.34;
function makeCan(lab){
  const g=new THREE.Group();
  const side=new THREE.Mesh(new THREE.CylinderGeometry(CR,CR,CH*0.94,96,1,true),new THREE.MeshPhysicalMaterial({map:lab,roughness:.32,clearcoat:.6,clearcoatRoughness:.08}));
  side.position.y=CH*0.47;side.rotation.y=Math.PI;
  const shoulder=new THREE.Mesh(new THREE.CylinderGeometry(CR*0.9,CR,CH*0.05,96,1,true),metal);shoulder.position.y=CH*0.965;
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(CR*0.9,CR*0.9,0.01,96),metal);lid.position.y=CH*0.99;
  const rim=new THREE.Mesh(new THREE.TorusGeometry(CR*0.88,0.012,12,96),metal);rim.rotation.x=Math.PI/2;rim.position.y=CH*0.995;
  const tab=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.006,0.17),metal);tab.position.set(0,CH*0.998,-0.05);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(CR*0.92,CR,0.03,96),metal);base.position.y=0.015;
  [side,shoulder,lid,rim,tab,base].forEach(m=>{m.castShadow=true;m.receiveShadow=true;g.add(m);});
  return g;
}
for(let k=0;k<6;k++){const can=makeCan(k%2?labGa:labWm);const a=k*Math.PI/3;can.position.set(Math.cos(a)*0.505,-H*S/2+0.01,Math.sin(a)*0.505);can.rotation.y=-a+Math.PI/2;cans.add(can);}
let hero=cans.children[0],other=cans.children[1],heroM=[],otherM=[];

/* swap in the client's real can (Fluke.glb). Its textures use UV set 1, so copy that into the main UVs. */
const gaFlip=tex(asset('label_ga_s.webp'),null,true);gaFlip.wrapS=gaFlip.wrapT=THREE.RepeatWrapping;
pending++;
Promise.all([import('./model/can-model-1'),import('./model/can-model-2')]).then(([a,b])=>env.isDead()?new Promise(()=>{}):a.default+b.default).then(b64=>{const bin=Uint8Array.from(atob(b64.trim()),c=>c.charCodeAt(0));new THREE.GLTFLoader().parse(bin.buffer,'',g=>{
  const src=g.scene;
  src.traverse(o=>{if(o.isMesh){const ge=o.geometry;if(ge.attributes.uv2)ge.setAttribute('uv',ge.attributes.uv2);
    const ms=Array.isArray(o.material)?o.material:[o.material];
    ms.forEach(m=>{if(m.map){m.map.wrapS=m.map.wrapT=THREE.RepeatWrapping;m.map.anisotropy=aniso;}m.envMapIntensity=1.1;m.needsUpdate=true;});
    o.castShadow=o.receiveShadow=true;}});
  /* the model leans about 10 degrees in its own file: stand it straight, so it turns on its own axis */
  src.updateMatrixWorld(true);{let q=null;src.traverse(o=>{if(o.isMesh&&!q){const a=V(0,0,1).transformDirection(o.matrixWorld);q=new THREE.Quaternion().setFromUnitVectors(a,V(0,Math.sign(a.y)||1,0));}});if(q)src.quaternion.premultiply(q);}
  /* stand it up and size it to the box: tallest side becomes height */
  const wrap=new THREE.Group();wrap.add(src);
  let bb=new THREE.Box3().setFromObject(wrap),sz=bb.getSize(new THREE.Vector3());
  if(sz.x>sz.y&&sz.x>sz.z)src.rotation.z=Math.PI/2;else if(sz.z>sz.y&&sz.z>sz.x)src.rotation.x=-Math.PI/2;
  bb=new THREE.Box3().setFromObject(wrap);sz=bb.getSize(new THREE.Vector3());
  const k=CH/sz.y*.96;src.scale.multiplyScalar(k);
  bb=new THREE.Box3().setFromObject(wrap);const c=bb.getCenter(new THREE.Vector3());
  src.position.x-=c.x;src.position.z-=c.z;src.position.y-=bb.min.y;
  /* label material on the can: the one with the big label image */
  let labelMat=null;src.traverse(o=>{if(o.isMesh){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.map&&m.map.image&&m.map.image.width>2000&&!/steel/i.test(m.name))labelMat=m;});}});
  /* matte white lacquer: barely metallic, wide soft sheen, fine grain in the coat */
  let steelMat=null;src.traverse(o=>{if(o.isMesh){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(/steel/i.test(m.name))steelMat=m;});}});
  const coat=(map,env,ao)=>{const m=new THREE.MeshPhysicalMaterial({map,color:0xd0d0d0,metalness:.04,roughness:.5,clearcoat:.95,clearcoatRoughness:.29,side:labelMat.side});m.envMapIntensity=1.1;m.envMap=env;return skin(m,{rep:[27,20],amt:.15,ao,flag:.8});};
  const alu=(env,ao)=>{if(!steelMat)return null;const m=steelMat.clone();m.envMap=env;m.color.setScalar(1.55);if(m.normalScale)m.normalScale.set(.35,.35);return skin(m,{rep:[3,60],amt:.1,rmin:.34,ao});};
  const wmMap=labelMat.map,wmBox=coat(wmMap,envBox,1),gaMat=coat(gaFlip,envBox,1),alBox=alu(envBox,1);
  heroM=[coat(wmMap,envBox,1),alu(envBox,1)];otherM=[coat(gaFlip,envBox,1),alu(envBox,1)];
  const dress=(n,lab,al)=>n.traverse(m=>{if(m.isMesh){const f=x=>x===labelMat?lab:x===steelMat&&al?al:x;m.material=Array.isArray(m.material)?m.material.map(f):f(m.material);}});
  const old=[...cans.children];
  old.forEach((o,k)=>{const n=wrap.clone(true);
    if(k===0)dress(n,heroM[0],heroM[1]);else if(k===1)dress(n,otherM[0],otherM[1]);else dress(n,k%2?gaMat:wmBox,alBox);
    n.position.copy(o.position);n.rotation.copy(o.rotation);cans.remove(o);cans.add(n);});
  /* keep the order: index 1 is the hero can */
  const kids=[...cans.children];hero=kids[0];other=kids[1];hero.rotation.order=other.rotation.order='ZXY';computePoints();mats.clear();
  done();warm();
},()=>done());}).catch(()=>done());

const caps=[
  ['01 · The dieline','One sheet. Six walls.','The final print artwork, exactly as it goes to press.'],
  ['02 · Fold','Six panels. One hex.','DN Designs built the box around a hexagon, not a rectangle.'],
  ['03 · Close','Every side, called.','Watermelon, green apple and the black strap meet all the way round.'],
  ['04 · Open','Six cans inside.','Three Watermelon Spark, three Green Apple Rush.']
];
let capIdx=-1;const capEl=document.getElementById('bxcap');
function setCap(i){if(i===capIdx)return;capIdx=i;capEl.classList.add('swap');setTimeout(()=>{document.getElementById('bxk').textContent=caps[i][0];document.getElementById('bxh').textContent=caps[i][1];document.getElementById('bxp').textContent=caps[i][2];capEl.classList.remove('swap');},220);}
const railB=[...document.querySelectorAll('#bxrail b')];

/* front of the can = middle of the label (found on the GLB once it loads) */
let frontAng=0;
function computePoints(){try{let lab=null;hero.traverse(o=>{if(o.isMesh){const m=Array.isArray(o.material)?o.material[0]:o.material;if(m&&m.map&&!/steel/i.test(m.name||'')&&!/steel/i.test((m.map.name||'')))lab=o;}});
  if(!lab)return;hero.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(hero.matrixWorld).invert();
  const pos=lab.geometry.attributes.position,uv=lab.geometry.attributes.uv,v3=new THREE.Vector3();if(!uv)return;let bd=9;
  for(let i=0;i<pos.count;i++){const u=((uv.getX(i)%1)+1)%1,v=uv.getY(i);if(v<0.3||v>0.7)continue;let d=Math.abs(u-0.505);d=Math.min(d,1-d);
    if(d<bd){bd=d;v3.fromBufferAttribute(pos,i).applyMatrix4(lab.matrixWorld).applyMatrix4(inv);frontAng=Math.atan2(v3.x,v3.z);}}}catch(e){}}

const spot=new THREE.SpotLight(0xfff1dc,0,12,0.3,0.9,1.2);scene.add(spot);scene.add(spot.target);
const rimG=new THREE.SpotLight(0xff6a5c,0,9,0.55,1,1.4);scene.add(rimG);scene.add(rimG.target);
const rimW=new THREE.SpotLight(0xffffff,0,9,0.5,1,1.4);scene.add(rimW);scene.add(rimW.target);
const hemi=scene.children.find(o=>o.isHemisphereLight);
const mats=new Set();
function collectMats(){mats.clear();scene.traverse(o=>{if(o.isMesh){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.envMapIntensity!==undefined){if(m.userData.env0===undefined)m.userData.env0=m.envMapIntensity;mats.add(m);}});}});}
const stEl=document.querySelector('.bx .st'),ptsEl=document.getElementById('bxpts'),cpEl2=document.getElementById('bxcap');
const ptK=document.getElementById('ptK'),ptT=document.getElementById('ptT'),ptP=document.getElementById('ptP');
const shortest=(a,b,t)=>{let d=((b-a+Math.PI*3)%(Math.PI*2))-Math.PI;return a+d*t;};

/* flavours: active can in the middle, the other beside it in dull light; tap to swap */
const FL=[{name:'Watermelon Spark',line:'Watermelon lemonade & mint.',gc:[248,89,89]},
          {name:'Green Apple Rush',line:'Sparkling green apple.',gc:[132,176,30]}];
let active=1,swapS=1,lastP=0,flShown=-1; /* the story ends on Green Apple, so that one stands in front until somebody picks */
const swEl=document.getElementById('bxsw'),swBtns=[...swEl.querySelectorAll('button')];
function choose(k){if(k===active)return;active=k;swBtns.forEach((b,i)=>b.classList.toggle('on',i===k));}
swBtns.forEach(b=>b.addEventListener('click',()=>choose(+b.dataset.f)));
const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
function hitSide(e){const r=cv.getBoundingClientRect();mouse.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mouse,camera);
  const side=active===0?other:hero;return side&&ray.intersectObject(side,true).length>0;}
cv.addEventListener('click',e=>{if(lastP>.985&&hitSide(e))choose(1-active);});
cv.addEventListener('pointermove',e=>{stEl.classList.toggle('pick',lastP>.985&&hitSide(e));});
function setFlav(k){if(flShown===k)return;flShown=k;ptsEl.classList.add('swap');setTimeout(()=>{ptK.textContent=lastP>.93?'Flavours · 0'+(k+1)+' / 02':'Flavour';ptT.textContent=FL[k].name;ptP.textContent=FL[k].line;ptsEl.classList.remove('swap');},200);}

/* ---------- scroll timeline ---------- */
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seg=(p,a,b)=>clamp((p-a)/(b-a));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const lerp=(a,b,t)=>a+(b-a)*t;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const flatC=V(XS[6]/2*S+0.2,H*S/2,0), hexC=V((XS[1]-XS[0])/2*S,H*S/2,-APO*S);
const BOT=-H*S/2;
let P=0,target=0;
/* how the big can stands: leaning left, lid turned to us, running out of the bottom of the frame */
const LEAN=.36,NOD=.27;
const UP=V(-Math.sin(LEAN),Math.cos(LEAN)*Math.cos(NOD),Math.sin(NOD)).normalize(); /* its long axis: cans arrive and leave along it */
function pose(s){
  lastP=s;
  const A=.466,p=s<A?s/A*.53:.53+(s-A)/(1-A)*.47; /* p: the box part. s: the whole scroll */
  /* phases */
  const bot=ease(seg(p,.06,.12)), fold=ease(seg(p,.09,.28)), close=ease(seg(p,.28,.35));
  const spin=ease(seg(p,.35,.46)), open=ease(seg(p,.46,.53));
  const rise=ease(seg(s,A,.57)), dark=ease(seg(s,.487,.575)), turn=ease(seg(s,.585,.70));
  const flip=ease(seg(s,.70,.79)), turn2=ease(seg(s,.79,.905)), fin=ease(seg(s,.915,.985));
  const bounds=[[0,.079],[.079,.246],[.246,.404],[.404,A],[A,.70],[.70,.915],[.915,1]];
  railB.forEach((b,k)=>b.style.setProperty('--f',seg(s,bounds[k][0],bounds[k][1]).toFixed(3)));
  /* the dieline stands facing the screen, then folds */
  G.rotation.set(0,0,0);
  for(let i=1;i<6;i++)hinges[i].rotation.y=Math.PI/3*fold;
  lidBot.rotation.x=Math.PI/2*bot;
  lidTop.rotation.x=-Math.PI/2*close+Math.PI*0.62*open;
  const c=flatC.clone().lerp(hexC,fold);
  G.position.set(-c.x,-c.y,-c.z);
  C.rotation.y=((-Math.PI*2*spin)%(Math.PI*2))-0.5*fold;
  /* cans live inside only once the lid is shut, so nobody sees them go in */
  const inside=close>.98||open>0;
  cans.visible=inside;
  for(const k of cans.children){k.rotation.order='ZXY';}   /* spin first, then nod, then lean: the can turns on its own axis */
  foldU.value=ease(seg(p,.13,.26));
  /* camera: dead-on front view of the flat sheet, then a 3/4 view, then over the open box */
  const tall=Math.tan(camera.fov*Math.PI/360)*camera.aspect,fw=Math.max(8.6,(XS[6]/2*S+.62)/tall);
  const cam0=V(0,0.35,fw), cam1=V(3.1,1.7,5.2), cam2=V(1.6,4.2,3.0);
  const camP=cam0.clone().lerp(cam1,ease(seg(p,.07,.30))).lerp(cam2,open);
  const tgt=V(0,0.35,0).lerp(V(0,0,0),ease(seg(p,.07,.30))).lerp(V(0,-0.1,0),open);
  /* grid behind the sheet fades once it starts folding */
  stEl.style.setProperty('--grid',(1-ease(seg(p,.07,.2))).toFixed(3));
  /* hero can: rises front first, holds, turns a full 360 to show the back, comes home */
  if(mats.size<5)collectMats();
  key.intensity=2.6*(1-dark);if(hemi)hemi.intensity=.12*(1-dark);
  /* the box studio fades out, then the strip light comes on: two different sets, one lights-off beat between them */
  const off=1-seg(dark,0,.5),on=ease(seg(dark,.42,1));
  mats.forEach(m=>{m.envMapIntensity=m.userData.env0*off;});
  footU.value.set(on*(1-fin),cv.height);
  [heroM,otherM].forEach((M,k)=>M.forEach(m=>{if(!m)return;m.envMap=on>0?envFl[k]:envBox;m.envMapIntensity=on>0?1.12*on:m.userData.env0*Math.max(off,.02);m.userData.u.uAo.value=k?(rise>0?0:1):1-ease(seg(rise,.1,.6));}));
  swapS+=((active)-swapS)*0.09;if(Math.abs(active-swapS)<.001)swapS=active;
  const mixF=lerp(flip,swapS,fin);bd.uD.value=dark;bd.uB.value=ease(seg(p,.07,.2));bd.uM.value=mixF;bd.uA.value=camera.aspect;bd.uT.value=camera.aspect<1?1:0;bd.uC.value.set(camera.aspect<1?.5:lerp(.57,.5,fin),lerp(.2,.24,fin));
  stEl.style.setProperty('--fs',fin.toFixed(3));swEl.classList.toggle('on',fin>.9);
  cpEl2.style.opacity=(1-seg(s,A,.50)).toFixed(3);
  ptsEl.style.opacity=(ease(seg(s,.535,.57))*(camera.aspect<1?1-Math.sin(Math.PI*flip):1)).toFixed(3); /* phones: the caption steps aside while the cans change places */
  floor.material.opacity=.5*(1-dark);floor.visible=dark<.97;renderer.shadowMap.autoUpdate=dark<.97; /* the big can needs no shadow pass */
  if(p<.53){setCap(p<.09?0:p<.28?1:p<.53&&open<=0?2:3);}
  if(open>0&&p<.53)setCap(3);
  let camFinal=camP, tgtFinal=tgt;
  if(rise>0||p>=.53){
    C.rotation.y=lerp(C.rotation.y,0,rise);
    const ring=V(.505,BOT+0.01,0),tallS=camera.aspect<1;
    const base=V(0,BOT+1.61,0),frontY=-frontAng;
    /* where the middle of the can sits, and from there its foot */
    const mid=V(0,BOT+1.61+CH*.5,0),stand=(o,c,nod,lean,yaw)=>{o.rotation.set(nod,yaw,lean);o.position.set(0,CH*.5,0).applyEuler(new THREE.Euler(nod,0,lean,'ZXY')).multiplyScalar(-1).add(c);};
    const lean=LEAN*dark,nod=NOD*dark;
    const riseC=V(ring.x,BOT+.01+CH*.5,ring.z).lerp(V(lerp(ring.x,0,ease(seg(s,.50,.57))),mid.y,0),rise);
    /* watermelon: up, one full turn, out along its own axis. green apple follows on the same axis, one full turn */
    const heroC=riseC.addScaledVector(UP,1.8*flip),otherC=mid.clone().addScaledVector(UP,-1.8*(1-flip));
    const yawH=frontY+.1*dark+Math.PI*2*turn+.9*flip,yawO=frontY+.1-1.1*(1-flip)+Math.PI*2*turn2;
    /* the last frame: both cans, the picked one in front */
    const front=V(0,mid.y,0),side=V(1.12,mid.y-.03,-.85),faceC=Math.atan2(.5,3.8),faceS=Math.atan2(-.62,4.65);
    const put=(o,c,yaw,w)=>{ /* w 0 = in front, 1 = at the side */
      const c2=front.clone().lerp(side,w).add(V(0,0,Math.sin(Math.PI*w)*(o===hero?.35:-.35)));
      stand(o,c.lerp(c2,fin),lerp(nod,.1,fin),lerp(lean,lerp(.16,-.1,w),fin),shortest(yaw,frontY+lerp(faceC,faceS,w),fin));};
    put(hero,flip<1?heroC:side.clone().add(V(1.5,.1,0)),yawH,swapS);      /* comes back from the right for the pair */
    if(dark>.97)put(other,otherC,yawO,1-swapS);
    G.visible=dark<.97;
    cans.children.forEach(k=>{if(k===hero){k.visible=flip<1||fin>0;return;}if(k===other){k.visible=dark<.97||flip>0;return;}k.visible=dark<.97;});
    /* camera: right up to the can, then back for the pair */
    const drift=V(lerp(-.12,.10,seg(s,.57,.90)),lerp(.10,-.04,seg(s,.57,.90)),0);
    const aim=tallS?V(mid.x,mid.y-.30,0):V(mid.x-.33,mid.y+.13,0),close=aim.clone().add(drift).add(V(0,.02,tallS?2.75:2.02));
    const px=tallS?.5:.3,wide=V(px,mid.y+0.05,Math.max(3.9,.92/tall));
    camFinal=camP.clone().lerp(close,rise).lerp(wide,fin);
    tgtFinal=tgt.clone().lerp(aim,rise).lerp(V(px-.02,mid.y-(tallS?.15:0),-0.2),fin);
    /* a narrow hard light along the strip side gives the edge of the shape and the lid its spark */
    spot.position.set(mid.x-2.6,mid.y+1.5,1.5);spot.target.position.copy(mid);spot.angle=.42;spot.penumbra=1;spot.intensity=on*9;
    const gc=FL[mixF>.5?1:0].gc;rimG.color.setRGB(gc[0]/255,gc[1]/255,gc[2]/255);
    rimG.position.set(mid.x+1.5,mid.y-1.2,-1.1);rimG.target.position.copy(mid);rimG.intensity=on*9;
    rimW.position.set(mid.x+1.3,mid.y+1.2,-1.6);rimW.target.position.copy(mid);rimW.intensity=on*10;
    setFlav(fin>.35?active:flip>.5?1:0);
  }else{spot.intensity=rimG.intensity=rimW.intensity=0;G.visible=true;
    /* scrolled back up: put every can back in its slot */
    cans.children.forEach((k,idx)=>{const a=idx*Math.PI/3;k.visible=true;k.position.set(Math.cos(a)*0.505,BOT+0.01,Math.sin(a)*0.505);k.rotation.set(0,-a+Math.PI/2,0);});}
  camera.position.copy(camFinal);camera.lookAt(tgtFinal);
  document.getElementById('bxhint').style.opacity=p>.02?0:1;
}

const scroller=document.getElementById('bxscroll');
function readScroll(){const r=scroller.getBoundingClientRect();target=clamp(-r.top/(r.height-VH()));}
addEventListener('scroll',readScroll,{passive:true});
function size(){const w=cv.clientWidth,h=cv.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;
  camera.fov=w<h?44:32;camera.updateProjectionMatrix();}
addEventListener('resize',()=>{size();dirty=2;});size();readScroll();P=target;
let vis=false,last=0,was=-1,slow=0,lastDraw=0;
/* draw two hidden frames once everything is in, so nothing compiles in the middle of a scroll */
const warm=()=>{const idle=env.idle||(f=>setTimeout(f,60));idle(()=>{const keep=P;pose(.5);renderer.render(scene,camera);idle(()=>{pose(.75);renderer.render(scene,camera);pose(.95);renderer.render(scene,camera);pose(keep);renderer.render(scene,camera);dirty=3;});});};
function loop(n){if(!vis)return;const k=1-Math.exp(-(Math.min(60,n-last)||16)/115);last=n;P+=(target-P)*(reduce?1:k);if(Math.abs(target-P)<.00004)P=target;
  /* slow graphics chip: drop the resolution one step instead of dropping frames */
  if(P!==was){slow=n-lastDraw<200&&n-lastDraw>26?slow+1:Math.max(0,slow-1);if(slow>24&&ratio>1){ratio=Math.max(1,ratio-.25);renderer.setPixelRatio(ratio);size();slow=0;}lastDraw=n;}
  if(P!==was||Math.abs(swapS-active)>.001||dirty>0){was=P;if(dirty>0)dirty--;pose(P);renderer.render(scene,camera);}
  requestAnimationFrame(loop);}
new IntersectionObserver(es=>{const v=es[es.length-1].isIntersecting;if(v&&!vis){vis=true;dirty=2;last=performance.now();requestAnimationFrame(loop);}vis=v;},{rootMargin:'120px'}).observe(scroller);
};
/* build it when the page is quiet, or at the latest when it is two screens away */
{ let built=false;const go=()=>{if(!built&&window.THREE&&THREE.GLTFLoader){built=true;buildBox();}},idle=env.idle||(f=>setTimeout(f,200));
  const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();go();}},{rootMargin:'220% 0px'});o.observe(document.getElementById('bxscroll'));
  const later=()=>setTimeout(()=>idle(go,{timeout:3000}),700);
  if(document.readyState==='complete')later();else addEventListener('load',later); }
}
