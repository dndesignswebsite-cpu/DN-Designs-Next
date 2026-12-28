/* eslint-disable */
export default function s02(env) {
const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
/* typeface: every letter glides from ExtraLight 200 to ExtraBold 800. The letters are Inter's own outlines, blended point by point and drawn on a canvas,
   so the browser never has to set the line again. Drag the ball to do it by hand. */
{
  const GL={"N":["mllcclllllccllz",[215,0,309,0,309,1036,309,1124,304,1240,301,1370,388,1234,451,1136,521,1035,1248,0,1353,0,1353,1490,1259,1490,1259,431,1259,340,1261,232,1266,117,1198,229,1129,333,1069,418,319,1490,215,1490],[116,0,478,0,478,617,478,711,468,873,456,1050,539,872,594,760,682,617,1063,0,1452,0,1452,1490,1090,1490,1090,856,1090,752,1101,581,1111,432,1048,594,986,707,920,817,504,1490,116,1490],1568,1568],"O":["mcccczmccccz",[772,-20,1143,-20,1403,283,1403,744,1403,1206,1143,1510,772,1510,399,1510,139,1205,139,744,139,285,399,-20,772,-20,772,69,454,69,232,335,232,744,232,1159,457,1421,772,1421,1086,1421,1310,1157,1310,744,1310,332,1086,69,772,69],[792,-20,1191,-20,1500,253,1500,744,1500,1236,1191,1510,792,1510,391,1510,82,1236,82,744,82,255,391,-20,792,-20,792,290,575,290,443,450,443,744,443,1039,575,1200,792,1200,1008,1200,1140,1040,1140,744,1140,450,1008,290,792,290],1542,1583],"T":["mlllllllz",[118,1403,594,1403,594,0,688,0,688,1403,1164,1403,1164,1490,118,1490],[66,1202,517,1202,517,0,869,0,869,1202,1320,1202,1320,1490,66,1490],1282,1386],"L":["mlllllz",[215,0,1036,0,1036,87,310,87,310,1490,215,1490],[116,0,1092,0,1092,288,469,288,469,1490,116,1490],1154,1158],"U":["mclllcclllcz",[745,-23,1066,-23,1296,201,1296,505,1296,1490,1202,1490,1202,510,1202,255,1013,67,745,67,476,67,287,255,287,510,287,1490,193,1490,193,505,193,201,424,-23,745,-23],[744,-19,1119,-19,1373,196,1373,529,1373,1490,1020,1490,1020,558,1020,401,909,289,744,289,581,289,469,401,469,558,469,1490,116,1490,116,529,116,196,367,-19,744,-19],1489,1489],"C":["mclcccclcccz",[772,-20,1107,-20,1310,226,1352,467,1257,467,1217,264,1042,69,772,69,479,69,232,305,232,744,232,1180,478,1421,772,1421,1042,1421,1217,1227,1257,1023,1352,1023,1310,1267,1106,1510,772,1510,400,1510,139,1206,139,744,139,283,400,-20,772,-20],[787,-20,1192,-20,1419,260,1446,526,1089,526,1064,381,954,290,794,290,580,290,443,445,443,744,443,1033,577,1200,796,1200,956,1200,1065,1109,1088,964,1445,964,1404,1311,1141,1510,787,1510,390,1510,82,1236,82,744,82,255,384,-20,787,-20],1485,1523],"K":["mlllllllllclllz",[215,0,309,0,309,524,545,778,1099,0,1210,0,610,843,1211,1490,1088,1490,607,971,501,857,408,753,308,637,309,967,309,1490,215,1490],[116,0,469,0,469,400,659,615,1048,0,1463,0,902,847,1442,1490,1018,1490,686,1083,586,958,521,866,463,764,469,1124,469,1490,116,1490],1275,1512],"E":["mlllllllllllz",[215,0,1064,0,1064,87,309,87,309,704,1002,704,1002,791,309,791,309,1403,1047,1403,1047,1490,215,1490],[116,0,1149,0,1149,288,469,288,469,612,1096,612,1096,894,469,894,469,1202,1150,1202,1150,1490,116,1490],1208,1249],"D":["mccllzmllccz",[630,0,1073,0,1328,277,1328,749,1328,1213,1080,1490,661,1490,215,1490,215,0,309,87,309,1403,657,1403,1030,1403,1236,1159,1236,749,1236,335,1023,87,626,87],[664,0,1117,0,1397,280,1397,745,1397,1210,1117,1490,664,1490,116,1490,116,0,469,302,469,1188,644,1188,905,1188,1044,1068,1044,745,1044,422,905,302,649,302],1467,1480],"I":["mlllz",[309,1490,215,1490,215,0,309,0],[469,1490,116,1490,116,0,469,0],523,585],"A":["mlllllllzmlcclz",[61,0,161,0,333,469,1010,469,1184,0,1283,0,728,1490,613,1490,364,555,550,1064,586,1161,625,1273,670,1413,715,1274,754,1163,790,1064,978,555],[47,0,439,0,536,317,1032,317,1133,0,1529,0,1017,1490,544,1490,619,587,639,651,688,820,732,1008,777,1209,825,1009,874,821,926,651,946,587],1344,1576],"a":["mcllllcclcclccczmccclcz",[458,-25,633,-25,760,75,818,201,826,201,826,0,916,0,916,780,916,1023,736,1133,535,1133,361,1133,199,1055,135,894,222,863,265,973,378,1050,537,1050,716,1050,825,948,825,786,825,740,825,655,699,645,530,625,232,589,103,494,103,307,103,95,265,-25,458,-25,469,59,313,59,194,154,194,304,194,442,295,516,539,545,647,558,779,578,825,617,825,453,825,227,676,59,469,59],[428,-20,583,-20,691,42,752,157,761,157,761,0,1089,0,1089,759,1089,999,870,1132,592,1132,312,1132,136,1001,92,810,408,769,427,839,492,884,589,884,684,884,741,840,741,763,741,759,741,690,665,676,476,660,250,641,60,558,60,310,60,89,213,-20,428,-20,534,211,450,211,390,251,390,326,390,400,448,444,551,459,616,469,704,484,744,505,744,398,744,288,651,211,534,211],1101,1205]};
  const box=document.getElementById('tfl'),p=document.getElementById('morph'),r=document.getElementById('wr'),n=document.getElementById('wnow');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,cv=document.createElement('canvas'),c=cv.getContext('2d');
  const T=[...'NOT LUCK'].concat('#F15C4C',' ',[...'LOCKED IN'],'#C8DB4B'),LS=41,SP=[576,448],DOT=348,DM=102;  /* spacing, space, dot size and its margin in font units (2048 = 1em) */
  const letters=T.filter(t=>t.length<2&&t!==' ').length,cl=x=>Math.min(1,Math.max(0,x));
  const at=(e,i)=>{const q=cl(e*1.75-i/(letters-1)*.75);return q*q*q*(q*(6*q-15)+10);};
  const wide=T.reduce((s,t)=>s+(t.length>1?DOT+2*DM:t===' '?SP[1]+LS:GL[t][4]+LS),0)-DM;
  p.replaceChildren(cv);p.classList.add('cv');cv.setAttribute('aria-hidden','true');
  let W=0,H=0,D=1,K=1,now=0,goal=0,raf=0,last=0,seen=false,hold=false,num='';
  const size=()=>{const w=p.clientWidth;if(!w)return;D=Math.min(2,devicePixelRatio||1);W=w;K=W/wide;H=Math.ceil(1620*K);cv.style.height=H+'px';cv.width=Math.round(W*D);cv.height=Math.round(H*D);paint();};
  function paint(){
    c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(K*D,0,0,-K*D,0,1555*K*D);c.fillStyle='#0a0a0a';
    let x=-lead(),i=0;   /* the N starts exactly on the margin */
    for(const t of T){
      if(t.length>1){c.fillStyle=t;c.beginPath();c.arc(x+DM+DOT/2-LS,DOT/2,DOT/2,0,6.2832);c.fill();c.fillStyle='#0a0a0a';x+=DOT+2*DM;continue;}
      if(t===' '){x+=SP[0]+(SP[1]-SP[0])*now+LS;continue;}
      const g=GL[t],q=at(now,i++),a=g[1],b=g[2];let k=0;const v=()=>{const u=a[k]+(b[k]-a[k])*q;k++;return u;};
      c.beginPath();for(const o of g[0]){if(o==='m')c.moveTo(x+v(),v());else if(o==='l')c.lineTo(x+v(),v());else if(o==='c')c.bezierCurveTo(x+v(),v(),x+v(),v(),x+v(),v());else c.closePath();}
      c.fill();x+=g[3]+(g[4]-g[3])*q+LS;
    }
    const s=String(Math.round(200+600*now));if(s!==num){num=s;n.textContent=s;}
    r.style.setProperty('--w',now.toFixed(4));if(!hold)r.value=200+600*now;
  }
  function lead(){const q=at(now,0);let a=1e9,b=1e9;for(let k=0;k<GL.N[1].length;k+=2){a=Math.min(a,GL.N[1][k]);b=Math.min(b,GL.N[2][k]);}return a+(b-a)*q;}
  const step=t=>{raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;const d=goal-now;now=Math.abs(d)<.0004?goal:now+d*(1-Math.exp(-dt*(hold?18:5.5)));paint();if(now!==goal)kick();};
  const kick=()=>{if(!raf)raf=requestAnimationFrame(step);};
  const read=()=>{const b=box.getBoundingClientRect(),h=VH();goal=reduce?1:cl((h*.96-b.top)/(h*.9));if(goal!==now){if(!raf)last=performance.now();kick();}};
  new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen&&!hold)read();},{rootMargin:'20% 0px'}).observe(box);
  addEventListener('scroll',()=>{if(seen&&!hold)read();},{passive:true});
  r.step='any';r.addEventListener('input',()=>{hold=true;goal=(r.value-200)/600;if(!raf)last=performance.now();kick();});r.addEventListener('change',()=>{hold=false;});
  new ResizeObserver(size).observe(p);size();if(reduce){now=goal=1;paint();}
  /* the big A and a breathe between thin and bold in turn, drawn the same way */
  { const t1=document.querySelector('.tfb .t1'),k1=document.createElement('canvas'),x1=k1.getContext('2d');t1.replaceChildren(k1);let w=0,vis=false,go=0,t0=0,acc=0;
    const fit=()=>{const D=Math.min(2,devicePixelRatio||1);w=t1.clientWidth;k1.width=k1.height=Math.round(w*D);draw();};
    const glyph=(g,q,x)=>{const a=g[1],b=g[2];let k=0;const v=()=>{const u=a[k]+(b[k]-a[k])*q;k++;return u;};for(const o of g[0]){if(o==='m')x1.moveTo(x+v(),v());else if(o==='l')x1.lineTo(x+v(),v());else if(o==='c')x1.bezierCurveTo(x+v(),v(),x+v(),v(),x+v(),v());else x1.closePath();}return g[3]+(g[4]-g[3])*q;};
    function draw(){const s=k1.width/3750,q=reduce?.5:.5-.5*Math.cos(acc*.748),adv=GL.A[3]+(GL.A[4]-GL.A[3])*q+GL.a[3]+(GL.a[4]-GL.a[3])*(1-q);x1.setTransform(1,0,0,1,0,0);x1.clearRect(0,0,k1.width,k1.height);x1.setTransform(s,0,0,-s,0,k1.height/2+745*s);x1.fillStyle='#fff';x1.beginPath();const x=(3750-adv)/2;glyph(GL.a,1-q,x+glyph(GL.A,q,x));x1.fill();}
    const run=t=>{go=0;acc+=Math.min(.05,(t-t0)/1000);t0=t;draw();if(vis&&!reduce)go=requestAnimationFrame(run);};
    new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;if(vis&&!go&&!reduce){t0=performance.now();go=requestAnimationFrame(run);}}).observe(t1);new ResizeObserver(fit).observe(t1);fit(); }
  /* one glyph at a time, every weight */
  const g=document.getElementById('gly'),G=[['&',300],['K',800],['?',200],['5',700],['@',300],['R',800],['!',200],['%',600]];let i=0,on=false;
  new IntersectionObserver(x=>{on=x[0].isIntersecting}).observe(g);
  if(!reduce)setInterval(()=>{if(!on)return;i=(i+1)%G.length;g.textContent=G[i][0];g.style.fontWeight=G[i][1];g.classList.remove('pop');void g.offsetWidth;g.classList.add('pop');},950);
}
}
