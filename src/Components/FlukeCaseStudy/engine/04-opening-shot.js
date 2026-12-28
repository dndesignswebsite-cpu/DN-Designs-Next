/* eslint-disable */
export default function s04(env) {
const { addEventListener, removeEventListener, requestAnimationFrame, setTimeout, setInterval, IntersectionObserver, ResizeObserver, MutationObserver, fetch } = env;
/*  FLUKE · opening shot, live 3D (three.js r128, no video, no image files)
    A wooden cue strikes a red ball; the ball knocks three black blocks into the FLUKE logo.
    Units are centimetres. x = right, y = up, z = towards the viewer.

    Things you may want to change are in SHOT below.
    It needs these elements on the page: #hero #stage(canvas) #title #head #tagline #intro #hint #hintText #skip
    and, optionally, #replay. The page stays locked (body.locked) until the shot has played.            */
(function () {
'use strict';
const SHOT = {
  ballRadius: 3.2,
  blockHeight: 2.7,          // thickness of the letters
  drawBack: 0.43,            // seconds the cue is pulled back
  speed: 0.62,               // speed after the pull back (1 = real time, lower = slow motion)
  ink: 0x080809, red: [0.62, 0.001, 0.002], floor: '#ebebe9'
};
/* the wordmark, straight from the client's vector. piece_* are the three loose blocks */
const LOGO = {"F":[[[-23.292,0.295],[-22.278,6.752],[-17.942,6.758],[-18.15,5.385],[-20.994,5.38],[-21.793,0.295]],[[-24.725,-8.754],[-23.515,-1.061],[-19.18,-1.055],[-19.389,-2.428],[-22.232,-2.433],[-23.226,-8.754]]],"L":[[[-15.31,3.006],[-15.909,6.75],[-14.046,6.758],[-13.445,3.006]],[[-13.447,-8.754],[-15.102,1.647],[-13.238,1.656],[-11.854,-7.041],[-8.835,-7.036],[-8.555,-8.754]]],"U":[[[-5.609,-3.864],[-3.936,6.752],[-1.711,6.758],[-3.386,-3.864]],[[-2.701,-8.925],[-2.848,-8.923],[-2.993,-8.916],[-3.136,-8.905],[-3.276,-8.888],[-3.414,-8.868],[-3.549,-8.842],[-3.681,-8.813],[-3.811,-8.778],[-3.938,-8.739],[-4.062,-8.696],[-4.184,-8.648],[-4.302,-8.595],[-4.418,-8.538],[-4.532,-8.476],[-4.641,-8.41],[-4.746,-8.341],[-4.847,-8.267],[-4.944,-8.19],[-5.036,-8.109],[-5.124,-8.024],[-5.207,-7.935],[-5.286,-7.843],[-5.361,-7.748],[-5.431,-7.648],[-5.497,-7.545],[-5.558,-7.439],[-5.614,-7.329],[-5.666,-7.216],[-5.714,-7.099],[-5.756,-6.98],[-5.794,-6.859],[-5.826,-6.737],[-5.853,-6.613],[-5.874,-6.487],[-5.891,-6.359],[-5.902,-6.23],[-5.909,-6.099],[-5.91,-5.966],[-5.906,-5.832],[-5.896,-5.696],[-5.882,-5.559],[-5.862,-5.42],[-5.83,-5.22],[-3.607,-5.213],[-3.632,-5.422],[-3.644,-5.508],[-3.651,-5.593],[-3.653,-5.676],[-3.651,-5.757],[-3.644,-5.836],[-3.632,-5.913],[-3.616,-5.988],[-3.595,-6.062],[-3.57,-6.134],[-3.54,-6.203],[-3.505,-6.271],[-3.466,-6.337],[-3.422,-6.401],[-3.373,-6.462],[-3.321,-6.52],[-3.265,-6.574],[-3.207,-6.624],[-3.145,-6.669],[-3.081,-6.711],[-3.014,-6.747],[-2.945,-6.78],[-2.872,-6.808],[-2.797,-6.832],[-2.719,-6.852],[-2.638,-6.867],[-2.555,-6.878],[-2.468,-6.885],[-2.38,-6.887],[-2.29,-6.885],[-2.202,-6.878],[-2.115,-6.867],[-2.029,-6.852],[-1.945,-6.832],[-1.862,-6.808],[-1.78,-6.78],[-1.7,-6.747],[-1.621,-6.711],[-1.544,-6.669],[-1.468,-6.624],[-1.394,-6.574],[-1.322,-6.52],[-1.25,-6.462],[-1.182,-6.4],[-1.118,-6.336],[-1.058,-6.27],[-1.002,-6.202],[-0.95,-6.132],[-0.901,-6.061],[-0.857,-5.987],[-0.817,-5.911],[-0.78,-5.834],[-0.748,-5.755],[-0.72,-5.673],[-0.696,-5.591],[-0.676,-5.506],[-0.66,-5.42],[1.266,6.752],[3.492,6.758],[1.571,-5.422],[1.546,-5.56],[1.517,-5.697],[1.484,-5.832],[1.445,-5.966],[1.401,-6.099],[1.353,-6.23],[1.3,-6.359],[1.242,-6.487],[1.179,-6.613],[1.112,-6.737],[1.04,-6.86],[0.963,-6.981],[0.882,-7.1],[0.796,-7.217],[0.705,-7.331],[0.612,-7.441],[0.516,-7.548],[0.416,-7.651],[0.313,-7.751],[0.208,-7.846],[0.1,-7.938],[-0.012,-8.027],[-0.126,-8.111],[-0.243,-8.192],[-0.363,-8.269],[-0.485,-8.342],[-0.611,-8.411],[-0.739,-8.476],[-0.87,-8.538],[-1.003,-8.595],[-1.137,-8.648],[-1.273,-8.696],[-1.41,-8.739],[-1.548,-8.778],[-1.688,-8.813],[-1.829,-8.842],[-1.971,-8.868],[-2.115,-8.888],[-2.26,-8.905],[-2.406,-8.916],[-2.553,-8.923]]],"K":[[[12.912,-8.755],[9.409,-1.373],[9.422,-8.748],[6.856,-8.755],[6.849,6.751],[9.416,6.758],[9.422,1.274],[12.906,8.314],[15.471,8.317],[11.362,-0.03],[15.482,-8.755]]],"E":[[[18.694,5.38],[18.688,6.751],[23.023,6.758],[23.03,5.38]],[[18.694,-8.754],[18.688,4.02],[20.188,4.028],[20.196,0.003],[23.023,0.01],[23.03,-1.36],[20.188,-1.367],[20.196,-7.384],[23.023,-7.398],[23.03,-8.754]]],"piece_F":[[[-25.0,-1.069],[-24.79,0.302],[-23.292,0.309],[-23.501,-1.069]]],"piece_U":[[[-8.04,-5.227],[-7.832,-3.855],[-5.609,-3.849],[-5.818,-5.227]]],"piece_L":[[[-13.238,1.642],[-13.46,3.011],[-11.597,3.02],[-11.373,1.642]]]};

const $ = id => document.getElementById(id), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero = $('hero'), cv = $('stage'), head = $('head'), tagline = $('tagline'), title = $('title'), intro = $('intro'), hint = $('hint'), hintText = $('hintText');
const body = document.body.classList; body.add('locked');
['Not', 'luck.', 'Locked', 'in.'].forEach((w, wi) => { const s = document.createElement('span'); s.className = 'w'; s.setAttribute('aria-hidden', 'true');
  [...w].forEach((c, ci) => { const e = document.createElement('span'); e.className = 'ch'; e.textContent = c; e.style.transitionDelay = (wi * .12 + ci * .03) + 's'; s.appendChild(e); }); head.appendChild(s); });
const fail = () => { $('err').hidden = false; body.remove('locked'); };
if (!window.THREE) return fail();
let gl; try { gl = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return fail(); }
const phone = matchMedia('(max-width:800px)').matches;
let ratio = Math.min(devicePixelRatio, 1.5); gl.setPixelRatio(ratio); gl.outputEncoding = THREE.sRGBEncoding; gl.toneMapping = THREE.LinearToneMapping; gl.toneMappingExposure = 1;
env.onDispose(() => { gl.dispose(); gl.forceContextLoss(); });
gl.physicallyCorrectLights = true; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(20, 1, 20, 1200); scene.background = new THREE.Color(SHOT.floor);
const V = (x, y, z) => new THREE.Vector3(x, y, z), R = SHOT.ballRadius, H = SHOT.blockHeight;

/* ---------- light: a white studio with softboxes, used for reflections, plus a slightly soft sun ---------- */
const STUDIO = 1;                                   // layer only the reflections see
function studio(target, layer) {
  const add = (w, h, p, look, v) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v), side: THREE.DoubleSide, toneMapped: false })); m.position.copy(p); m.lookAt(look); if (layer) m.layers.set(layer); target.add(m); };
  const o = V(0, 0, 0);
  add(74, 46, V(-95, 98, -62), o, 9); add(70, 18, V(120, 80, 30), o, 5); add(190, 14, V(0, 60, -170), o, 5);
}
{ const env = new THREE.Scene(), wall = (v, side) => new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v * 1.01), side: side || THREE.BackSide });
  env.add(new THREE.Mesh(new THREE.BoxGeometry(700, 320, 700), [wall(.34), wall(.34), wall(.42), wall(.74), wall(.24), wall(.34)])); studio(env);
  const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(env, .02, 1, 1200).texture; pm.dispose(); }
studio(scene, STUDIO);
const SUN = V(-.62, .95, -.42).normalize(), RAYS = phone ? 2 : 3;      // several thin suns = shadows that get softer with distance
for (let i = 0; i < RAYS; i++) {
  const a = i * 2.39996, q = Math.sqrt((i + .5) / RAYS) * .021, l = new THREE.DirectionalLight(0xfff3e4, 3.4 / RAYS), s = l.shadow, c = s.camera;
  l.position.copy(SUN).multiplyScalar(170).add(V(Math.cos(a) * q * 170, 0, Math.sin(a) * q * 170)); l.castShadow = true; s.mapSize.set(1024, 1024);
  c.left = -70; c.right = 70; c.top = 70; c.bottom = -70; c.near = 60; c.far = 300; s.bias = -.0006; s.normalBias = .03; scene.add(l);
}

/* ---------- surfaces, all drawn in code ---------- */
const NOISE = new Float32Array(65536); { let k = 9; for (let i = 0; i < 65536; i++) { k = (k * 16807) % 2147483647; NOISE[i] = k / 2147483647; } }
const rnd = (x, y) => NOISE[(Math.imul(x | 0, 73) + Math.imul(y | 0, 14593)) & 65535];
const smooth = (x, y, px) => { const w = v => px ? ((v % px) + px) % px : v, i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (rnd(w(i), j) * (1 - a) + rnd(w(i + 1), j) * a) * (1 - b) + (rnd(w(i), j + 1) * (1 - a) + rnd(w(i + 1), j + 1) * a) * b; };
const cloud = (x, y, n, px) => { let s = 0, a = .5, f = 1; for (let i = 0; i < n; i++) { s += a * smooth(x * f, y * f, px && px * f); a *= .55; f *= 2; } return s; };
function paint(w, h, fn, color) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), d = g.createImageData(w, h); let k = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = fn(x / w, y / h); d.data[k++] = p[0]; d.data[k++] = p[1]; d.data[k++] = p[2]; d.data[k++] = 255; }
  g.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); if (color) t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy()); return t; }
const grey = v => { v = Math.max(0, Math.min(255, v * 255)); return [v, v, v]; };
const stone = paint(256, 256, (u, v) => { const n = cloud(u * 6, v * 6, 5, 6); return [0, (.24 + n * .34) * 255, 0]; });   // roughness lives in green
const pits = paint(256, 256, (u, v) => grey(.5 + (cloud(u * 26, v * 26, 3, 26) - .45) * .8));
[stone, pits].forEach(t => t.repeat.set(1 / 17, 1 / 17));
const mix = (a, b, t) => a.map((q, i) => q + (b[i] - q) * t), clamp = v => Math.max(0, Math.min(1, v));
/* ash: long growth rings cut at a slant, so the grain runs into arrow heads like on a real cue */
const WOODLEN = 64, wood = paint(192, 768, (u, v) => {
  const a = u * Math.PI * 2, z = (1 - v) * WOODLEN, X = Math.cos(a), Y = Math.sin(a);
  const ring = X * 2.6 + z * .10 + cloud(X * 1.1 + 5, z * .07 + Y, 3) * 2.2, f = ring - Math.floor(ring);
  let c = f < .12 ? mix([150, 92, 48], [98, 56, 26], f / .12) : f < .3 ? mix([98, 56, 26], [176, 118, 68], (f - .12) / .18) : mix([176, 118, 68], [196, 140, 86], (f - .3) / .7);
  const pore = smooth(u * 90, z * 1.1, 90); if (pore < .3) c = mix(c, [92, 54, 28], (.3 - pore) * 2.4);
  return mix(c, [214, 160, 104], cloud(u * 4, z * .2, 3, 4) * .3); }, true);
wood.wrapT = THREE.MirroredRepeatWrapping;
const brushed = paint(128, 64, (u, v) => [0, (.20 + .16 * smooth(u * 3, v * 60, 3)) * 255, 255]);
const chalkMap = paint(128, 128, (u, v) => { const n = cloud(u * 9, v * 9, 4, 9); return mix([44, 100, 128], [112, 170, 190], clamp(n * 1.5 - .25)); }, true);

/* ---------- letters as solid blocks ---------- */
const ink = new THREE.MeshPhysicalMaterial({ color: SHOT.ink, roughness: 1, roughnessMap: stone, metalness: 0, bumpMap: pits, bumpScale: .012, reflectivity: .42, envMapIntensity: .2 });
ink.onBeforeCompile = s => {                          // sides catch light from the table: darker at the top edge, brighter near the floor
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float hy;varying float up;').replace('#include <begin_vertex>', '#include <begin_vertex>\nhy=(modelMatrix*vec4(position,1.)).y;up=normalize(mat3(modelMatrix)*normal).y;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float hy;varying float up;').replace('#include <tonemapping_fragment>', 'float side=1.-smoothstep(.15,.6,abs(up));gl_FragColor.rgb*=mix(.92,mix(1.9,.8,smoothstep(0.,2.7,hy)),side);gl_FragColor.rgb=max(gl_FragColor.rgb-.0025,0.);\n#include <tonemapping_fragment>');
};
function block(polys, cx, cy) {
  const b = .16, shapes = polys.map(p => new THREE.Shape(p.map(q => new THREE.Vector2(q[0] - cx, q[1] - cy))));
  const g = new THREE.ExtrudeGeometry(shapes, { depth: H - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b + .02, bevelSegments: 4, curveSegments: 1 });
  g.translate(0, 0, b - H / 2); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, ink); m.castShadow = m.receiveShadow = true; m.position.set(cx, H / 2, -cy); scene.add(m); return m;
}
'FLUKE'.split('').forEach(k => block(LOGO[k], 0, 0));
const LOOSE = [ // where each block waits, how it is turned, how high it jumps
  { k: 'piece_F', at: [-24.6, 12.6], yaw: .55, jump: 9, from: 112 }, { k: 'piece_L', at: [-11.6, 13.4], yaw: -.4, jump: 8, from: 108 }, { k: 'piece_U', at: [-3.4, 14.2], yaw: .7, jump: 10, from: 106 }];
LOOSE.forEach(p => { const q = LOGO[p.k][0], cx = q.reduce((s, a) => s + a[0], 0) / q.length, cy = q.reduce((s, a) => s + a[1], 0) / q.length;
  p.mesh = block(LOGO[p.k], cx, cy); p.slot = p.mesh.position.clone(); p.start = V(p.at[0], H / 2, -p.at[1]); });

/* ---------- table: shadows from the sun, plus the soft dark where things touch it ---------- */
const table = new THREE.Mesh(new THREE.PlaneGeometry(210, 110), new THREE.ShadowMaterial({ color: 0x2c2d31, opacity: .30 })); table.rotation.x = -Math.PI / 2; table.receiveShadow = true; scene.add(table);
const contact = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return new THREE.CanvasTexture(c); };
const touch = (tex, w, h, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: o, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.y = .015; scene.add(m); return m; };
{ const W = 1024, S = 15, HH = 512, far = 4000;          // letters, blurred: drawn off canvas so only their blur lands on it
  const t = contact(W, HH, g => { g.fillStyle = '#000'; [[40, .30], [16, .34]].forEach(([blur, al]) => { g.shadowBlur = blur; g.shadowOffsetX = far; g.shadowColor = 'rgba(24,27,33,' + al + ')';
    'FLUKE'.split('').forEach(k => LOGO[k].forEach(p => { g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](W / 2 + q[0] * S - far, HH / 2 - (q[1] + 1) * S)); g.closePath(); g.fill(); })); }); });
  touch(t, W / S, HH / S, 1).position.z = 1; }
const blob = contact(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(14,14,18,.85)'); r.addColorStop(.22, 'rgba(18,18,22,.5)'); r.addColorStop(.55, 'rgba(24,26,30,.14)'); r.addColorStop(1, 'rgba(24,26,30,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const ballTouch = touch(blob, R * 2.3, R * 2.3, .9); LOOSE.forEach(p => p.touch = touch(blob, 4.6, 4.6, .5));

/* ---------- ball: lacquered, and it really mirrors the letters, the blocks and the cue ---------- */
const mirror = new THREE.CubeCamera(1, 700, new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }));
mirror.children.forEach(c => c.layers.enable(STUDIO)); scene.add(mirror);
const ball = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64), new THREE.ShaderMaterial({
  uniforms: { cube: { value: mirror.renderTarget.texture }, red: { value: V(...SHOT.red) }, sun: { value: SUN } },
  vertexShader: 'varying vec3 n,p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader: `uniform samplerCube cube;uniform vec3 red,sun;varying vec3 n,p;
  void main(){vec3 N=normalize(n),I=normalize(p-cameraPosition),r=reflect(I,N);
    float f=.045+.955*pow(1.-max(dot(-I,N),0.),5.),d=max(dot(N,sun),0.),low=smoothstep(.2,-1.,N.y);
    vec3 paint=red*(d*.95+.42+.16*N.y)+red*vec3(1.,.5,.45)*.5*low;                 // sun, sky, light back from the table
    vec3 m=textureCube(cube,vec3(-r.x,r.yz)).rgb;m=m*.35+max(m-.86,0.)*1.1;paint*=mix(1.,.45,smoothstep(-.72,-1.,N.y));   // dark where it meets the table
    float s=pow(max(dot(r,sun),0.),1800.)*14.;
    gl_FragColor=vec4(paint+m*f*1.15+s*f*6.,1.);
    #include <tonemapping_fragment>
    #include <encodings_fragment>
  }` })); ball.castShadow = true; scene.add(ball);

/* ---------- cue: chalked tip, brass ferrule, ash shaft. Local +y runs from the tip to the butt ---------- */
const cue = new THREE.Group(); cue.scale.setScalar(1.42); scene.add(cue);
const lathe = (pts, mat) => { const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[1], p[0])), 72), mat); m.castShadow = m.receiveShadow = true; cue.add(m); return m; };
lathe([[0, 0], [0, .12], [.05, .36], [.16, .50], [.34, .58], [.55, .62], [1, .625]], new THREE.MeshStandardMaterial({ map: chalkMap, bumpMap: chalkMap, bumpScale: .03, roughness: .95, side: 2 }));
lathe([[1, .6], [1.02, .645], [1.06, .655], [2.75, .665], [2.8, .655]], new THREE.MeshStandardMaterial({ color: 0xd9ae62, metalness: 1, roughness: 1, roughnessMap: brushed, side: 2 }));
{ const m = lathe([[2.79, .6], [2.8, .662], [2.86, .668], [30, .80], [60, .95], [140, 1.6]], new THREE.MeshPhysicalMaterial({ map: wood, roughness: .42, clearcoat: .35, clearcoatRoughness: .16, side: 2 }));
  const g = m.geometry, P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) U.setY(i, P.getY(i) / WOODLEN); }

/* ---------- the shot. f counts film frames (30 a second) ---------- */
const HIT = 16, PULL = SHOT.drawBack * 30, B0 = V(-39, 0, -23.5), REST = V(26.5, 0, -17.2), GAP = R + 1;
const near = p => V(p.at[0] + Math.cos(p.from * Math.PI / 180) * GAP, 0, -(p.at[1] + Math.sin(p.from * Math.PI / 180) * GAP));
const PTS = [B0, ...LOOSE.map(near)], VEL = [4.6, 3.7, 3.1, 2.7], T = [HIT];
for (let i = 0; i < 3; i++) T.push(T[i] + PTS[i].distanceTo(PTS[i + 1]) / VEL[i]);
const ROLL = 2 * PTS[3].distanceTo(REST) / VEL[3] * .92, END = T[3] + ROLL + 4, DIR = PTS[1].clone().sub(B0).normalize(), EL = 7 * Math.PI / 180;
const ease = (a, b, u) => { u = clamp(u); return a + (b - a) * u * u * (3 - 2 * u); }, UP = V(0, 1, 0), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion();
function ballAt(f, o) {
  if (f <= HIT) return o.copy(B0);
  for (let i = 0; i < 3; i++) if (f <= T[i + 1]) return o.lerpVectors(PTS[i], PTS[i + 1], (f - T[i]) / (T[i + 1] - T[i]));
  const u = Math.min(1, (f - T[3]) / ROLL), e = 1 - (1 - u) * (1 - u); o.lerpVectors(PTS[3], REST, e); o.z -= .66 * Math.sin(Math.PI * e); return o; }
const gap = f => f <= 2 ? 2.6 : f <= 11 ? ease(2.6, 13, (f - 2) / 9) : f <= HIT ? 13 * (1 - Math.pow((f - 11) / (HIT - 11), 1.8)) : f <= HIT + 4 ? -5 * (1 - Math.pow(1 - (f - HIT) / 4, 2)) : ease(-5, 46, (f - HIT - 4) / 34);
const cueAxis = V(-DIR.x * Math.cos(EL), Math.sin(EL), -DIR.z * Math.cos(EL)); cue.quaternion.setFromUnitVectors(UP, cueAxis);
const eye = V(0, 0, 0), aim = V(0, 0, 0), low = V(0, 0, 0);
function pose(f, sec) {
  ballAt(f, ball.position); ball.position.y = R; ballTouch.position.x = ball.position.x; ballTouch.position.z = ball.position.z;
  const g = gap(f) + (f <= 0 ? .55 * Math.sin(sec * 1.7) : 0);                      // the cue breathes while it waits
  cue.position.copy(B0).addScaledVector(DIR, -(R + g)); cue.position.y = R + Math.max(0, f - HIT - 6) * .1; cue.visible = f < HIT + 42;
  LOOSE.forEach((p, i) => { const m = p.mesh, n = 17, u = (f - T[i + 1]) / n; let y = 0;
    if (u <= 0) { m.position.copy(p.start); m.quaternion.setFromAxisAngle(UP, p.yaw); }
    else if (u < 1) { const h = 1 - Math.pow(1 - Math.min(1, u / .8), 1.7), r = 1 - Math.pow(1 - Math.min(1, u / .88), 1.35), d = low.copy(p.slot).sub(p.start), ax = V(d.z, 0, -d.x).normalize();
      m.position.lerpVectors(p.start, p.slot, h); y = 4 * p.jump * u * (1 - u); m.position.y = H / 2 + y;
      m.quaternion.copy(q1.setFromAxisAngle(ax, Math.PI * 2 * r)).multiply(q2.setFromAxisAngle(UP, p.yaw * (1 - r))); }
    else { const v = (f - T[i + 1] - n) / 5; m.position.copy(p.slot); m.quaternion.identity(); if (v < 1) m.position.y += y = 2.2 * v * (1 - v); }
    p.touch.position.x = m.position.x; p.touch.position.z = m.position.z; p.touch.material.opacity = .5 / (1 + y * .9); });
  /* camera: low beside the cue, then up in front of the finished word */
  let c = clamp((f - HIT) / (END - HIT)); c = c * c * c * (c * (c * 6 - 15) + 10); const w = hero.clientWidth, h = hero.clientHeight, a = w / h, k = 1 - c;
  let az, el, dist, half;                                                               // half = half the width to show, in cm
  if (a >= 1) { aim.set(-14 * k, 0, -(5.6 - 6.6 * c)); az = -9 * k; el = 33 + 19 * c; dist = 186 - 46 * c; half = dist * 18 / 70 * Math.max(1, 1.5 / a); }
  else { aim.set(-24 * k, 0, -(9 - 13 * c)); az = -7.2 * k; el = 40 + 14 * c; dist = 172 + 22 * c; half = dist * 18 / 108 * 1.02; }
  az *= Math.PI / 180; el *= Math.PI / 180; eye.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(dist).add(aim);
  camera.position.copy(eye); camera.aspect = a; camera.fov = 2 * Math.atan(Math.min(half / a / dist, a >= 1 ? 9 : 9)) * 180 / Math.PI; camera.lookAt(aim); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  if (c > .5 || title.style.top === '') { low.set(0, 0, 12).project(camera); title.style.top = Math.min(h - (h < 480 ? 74 : 150), (.5 - low.y * .5) * h + Math.max(16, h * .025)) + 'px'; }
}

/* ---------- play ---------- */
let before = 0, slow = 16, count = 0, level = 0, skip = false, alive = true, mirrorTick = 0;
let mode = 'idle', held = 0, t0 = 0, seen = true, drawnEnd = 0, sizeKey = '';
new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen && !alive) { alive = true; before = performance.now(); requestAnimationFrame(draw); } }).observe(hero);
const frames = s => { const f = s * 30; return f <= PULL ? f : PULL + (f - PULL) * SHOT.speed; };
function finish() { if (body.contains('done')) return; body.add('done'); head.classList.add('on'); tagline.classList.add('on'); intro.style.opacity = 0; hintText.textContent = 'Scroll'; hint.style.opacity = 1; body.remove('locked'); }
function draw(now) {
  if (!seen) { alive = false; return; } requestAnimationFrame(draw);
  /* slower computers: fewer pixels first, then a simpler mirror. It checks itself while the cue waits. */
  const dt = now - before; before = now; if (dt < 200) { slow = slow * .92 + dt * .08; if (++count > 30 && slow > 21 && level < 2) { level++; count = 0; slow = 16; ratio = level === 1 ? Math.min(ratio, 1) : Math.min(ratio, .8); gl.setPixelRatio(ratio); sizeKey = ''; } }
  if (mode === 'idle' && (skip = !skip) && level < 1 && count > 40) return;                  // waiting: half the frames are enough
  const w = hero.clientWidth, h = hero.clientHeight, key = w + 'x' + h; if (key !== sizeKey) { sizeKey = key; gl.setSize(w, h, false); drawnEnd = 0; }
  const f = mode === 'idle' ? 0 : mode === 'end' ? END + 25 : mode === 'hold' ? held : frames((now - t0) / 1000);
  if (f > END - 4) finish(); if (f > END + 22 && drawnEnd > 2) return; if (f > END + 22) drawnEnd++;     // stop drawing once everything rests
  pose(f, now / 1000);
  if (level < 2 || !(mirrorTick++ % 3)) { ball.visible = ballTouch.visible = false; mirror.position.copy(ball.position); const tm = gl.toneMapping; gl.toneMapping = THREE.NoToneMapping; mirror.update(gl, scene); gl.toneMapping = tm; ball.visible = ballTouch.visible = true; }
  gl.render(scene, camera);
}
function shoot(e) {
  if (body.contains('locked') && e && e.cancelable) e.preventDefault();
  if (mode === 'idle') { mode = 'shot'; t0 = performance.now(); intro.style.opacity = 0; hint.style.opacity = 0; }
}
/* the page listens to wheel and finger only while it is locked; afterwards scrolling belongs to the browser */
const listen = on => { const fn = on ? addEventListener : removeEventListener; fn('wheel', shoot, { passive: false }); fn('touchmove', shoot, { passive: false }); };
new MutationObserver(() => listen(body.contains('locked'))).observe(document.body, { attributes: true, attributeFilter: ['class'] }); listen(body.contains('locked'));
/* phone: a second swipe during the shot jumps to the end, nobody has to wait */
addEventListener('touchstart', () => { if (mode === 'shot' && performance.now() - t0 > 600 && body.contains('locked')) { mode = 'end'; drawnEnd = 0; } }, { passive: true });
addEventListener('keydown', e => { if (['ArrowDown', 'PageDown', ' ', 'Spacebar'].includes(e.key)) shoot(e); });
cv.addEventListener('click', () => shoot()); $('skip').onclick = () => { mode = 'end'; drawnEnd = 0; };
if ($('replay')) $('replay').onclick = () => { scrollTo({ top: 0, behavior: 'auto' }); body.remove('done'); body.add('locked'); head.classList.remove('on'); tagline.classList.remove('on'); intro.style.opacity = 1; hintText.textContent = 'Scroll to take the shot'; hint.style.opacity = 1; mode = 'idle'; drawnEnd = 0; };
if (reduce) mode = 'end';
window.flukeHero = { frame: f => { mode = 'hold'; held = f; } };      // for checking: flukeHero.frame(24) freezes that moment
requestAnimationFrame(draw);
})();
}
