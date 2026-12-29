// The Wlue's can in 3D. Built from the flat label artwork; scroll moves it from pose to pose.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Sprite, SpriteMaterial, CylinderGeometry, LatheGeometry, TorusGeometry, PlaneGeometry, BoxGeometry,
  MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, DirectionalLight, TextureLoader, CanvasTexture, PMREMGenerator, Vector2, Color,
  SRGBColorSpace, NeutralToneMapping, BackSide, DoubleSide,
} from 'three';
import { IMG } from './data';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
const back = t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
const TAU = Math.PI * 2;
const rnd = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5; return v - Math.floor(v); };

/* ---------- studio: soft boxes that the metal and the lacquer reflect ---------- */
function studio(renderer) {
  const s = new Scene(), box = new BoxGeometry();
  const wall = new Mesh(box, new MeshBasicMaterial({color: new Color(.2, .2, .21), side: BackSide}));
  wall.scale.set(12, 10, 12); s.add(wall);
  const lamp = (x, y, z, w, h, d, power) => {
    const m = new Mesh(box, new MeshBasicMaterial({color: new Color(power, power, power)}));
    m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m);
  };
  lamp(-5, 1, 2.6, .2, 7, 1.6, 7);    // tall strip, left
  lamp(5.2, .5, .5, .2, 7, 1.2, 4);  // wide strip, right edge
  lamp(0, 4.8, 1, 7, .2, 5, 2.2);      // overhead
  lamp(1.5, 1, 5.8, 6, 5, .1, .75);     // gentle front fill
  lamp(0, -4.8, 0, 9, .2, 9, .5);
  lamp(3.3, 0, 4.6, .5, 8, .5, .03);   // dark flags give the rims some bite
  lamp(-3, 0, 5, .5, 8, .4, .03);
  const p = new PMREMGenerator(renderer), t = p.fromScene(s, .018).texture;
  p.dispose();
  return t;
}

/* ---------- one can ---------- */
const metal = new MeshStandardMaterial({color: 0xd3d5d8, metalness: 1, roughness: .24, side: DoubleSide});
const lidMetal = new MeshStandardMaterial({color: 0xc9cbce, metalness: 1, roughness: .34, side: DoubleSide});
const lining = new MeshStandardMaterial({color: 0xb9babb, metalness: .85, roughness: .5, side: BackSide});
const pts = a => a.map(([x, y]) => new Vector2(x, y));

function makeCan(map, r, h, paint) {
  const spin = new Group(), top = h / 2, lid = new Group();
  const label = new MeshPhysicalMaterial({map, roughness: .78, clearcoat: .32, clearcoatRoughness: .4, envMapIntensity: .62});
  spin.add(new Mesh(new CylinderGeometry(r, r, h, 128, 1, true, -Math.PI, TAU), label));
  spin.add(new Mesh(new CylinderGeometry(r * .965, r * .965, h, 96, 1, true), lining));
  // Rolled steel rim on top only
  const ring = (y, k) => new Mesh(new LatheGeometry(pts([
    [r * .998, y - .062 * k], [r + .014, y - .06 * k], [r + .023, y - .05 * k], [r + .026, y - .03 * k], [r + .026, y - .008 * k],
    [r + .021, y + .008 * k], [r + .01, y + .016 * k], [r - .002, y + .012 * k], [r - .012, y - .004 * k], [r - .016, y - .07 * k]]
    ), 128), metal);
  spin.add(ring(top, 1));
  // Painted tin foot: the colour runs all the way down, turns under, and ends in a hairline edge
  const tin = new MeshPhysicalMaterial({color: paint, roughness: .78, clearcoat: .32, clearcoatRoughness: .4, envMapIntensity: .62, side: DoubleSide});
  spin.add(new Mesh(new LatheGeometry(pts([[r - .004, -top - .013], [r - .02, -top - .012], [r - .026, -top + .03], [r * .8, -top + .036], [0, -top + .03]]), 128), tin));
  spin.add(new Mesh(new LatheGeometry(pts([[r - .001, -top + .001], [r + .0035, -top - .001], [r + .005, -top - .006], [r + .003, -top - .011], [r - .004, -top - .013]]), 128), metal));
  // Ring-pull end, sunk below the rim
  lid.add(new Mesh(new LatheGeometry(pts([[0, -.05], [r * .52, -.05], [r * .56, -.04], [r * .6, -.05], [r * .78, -.05], [r * .82, -.036], [r * .86, -.05], [r * .9, -.05], [r * .93, -.03], [r - .014, -.004]]), 128), lidMetal));
  const pull = new Mesh(new TorusGeometry(r * .17, r * .035, 14, 48), metal);
  pull.rotation.x = -Math.PI / 2 + .06; pull.scale.y = 1.25; pull.position.set(0, -.026, r * .3);
  const tab = new Mesh(new CylinderGeometry(r * .11, r * .11, .016, 40), metal); tab.position.set(0, -.032, r * .58); tab.scale.z = 1.5;
  const rivet = new Mesh(new CylinderGeometry(r * .04, r * .05, .02, 24), metal); rivet.position.set(0, -.018, r * .6);
  lid.add(pull, tab, rivet);
  lid.position.y = top; lid.userData.y = top;
  spin.add(lid);
  // Joints: outer places and leans, spin turns the can on its own axis
  const lean = new Group(), outer = new Group();
  lean.add(spin); outer.add(lean);
  return Object.assign(outer, {spin, lean, lid, r, h, label});
}

function blurTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 512;
  const g = c.getContext('2d');
  // Only the shadow lands on the canvas: Safari has no canvas filter, but it does draw shadows
  g.shadowColor = '#000'; g.shadowBlur = 54; g.shadowOffsetX = 1000; g.fillRect(-928, 72, 112, 368);
  return new CanvasTexture(c);
}

/* ---------- poses ---------- */
// t: panel time (panel i holds from 2i to 2i+1), x/y: from centre in screen widths/heights, h: can height in screen heights,
// rx: nod, rz: lean, ry: turn. 0 faces the logo; about -2.1 faces "99% less plastic".
const WIDE = [
  [0, .31, -.05, .82, .22, -.22, -.55], [1, .31, -.01, .86, .12, -.13, .5],
  [2, -.25, 0, .8, .06, .03, TAU], [3, -.25, 0, .82, .06, -.03, TAU + .5],
  [4, .22, -.2, 1.3, .05, .06, TAU * 2 - .3], [5, .22, -.14, 1.28, .05, .02, TAU * 3 - .1],
  [6, .08, -.15, .66, .5, .04, TAU * 3 - .25], [7, .08, -.15, .66, .56, -.03, TAU * 3 + .2],
  [8, 0, -.155, .58, .1, 0, TAU * 4], [9, 0, -.15, .6, .1, 0, TAU * 4 + .2], [10, 0, -.15, .6, .1, 0, TAU * 4 + .3],
];
const TALL = [
  [0, .02, -.2, .46, .22, -.3, -.55], [1, .02, -.18, .49, .12, -.2, .5],
  [2, 0, .2, .46, .06, .05, TAU], [3, 0, .2, .47, .06, -.05, TAU + .5],
  [4, 0, .2, .56, .05, .06, TAU * 2 - .3], [5, 0, .2, .56, .05, .02, TAU * 3 - .1],
  [6, 0, -.115, .36, .5, .04, TAU * 3 - .25], [7, 0, -.115, .36, .56, -.03, TAU * 3 + .2],
  [8, 0, -.15, .4, .1, 0, TAU * 4], [9, 0, -.15, .41, .1, 0, TAU * 4 + .2], [10, 0, -.15, .41, .1, 0, TAU * 4 + .3],
];
const at = (keys, t) => {
  t = clamp(t, 0, keys[keys.length - 1][0]);
  let i = 0; while (i < keys.length - 2 && keys[i + 1][0] < t) i++;
  const a = keys[i], b = keys[i + 1], raw = (t - a[0]) / (b[0] - a[0]);
  // Slow drift while a panel holds, eased travel between panels
  const k = i % 2 ? smooth(raw) : raw;
  return a.map((v, n) => mix(v, b[n], k));
};

/* ---------- start ---------- */
export async function start(root, {onPanel} = {}) {
  const canvas = root.querySelector('canvas');
  const renderer = new WebGLRenderer({canvas, alpha: true, antialias: true, powerPreference: 'high-performance'});
  const gl = renderer.getContext();
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1;
  const scene = new Scene(), camera = new PerspectiveCamera(24, 1, .1, 60), DIST = 9;
  camera.position.z = DIST;
  scene.environment = studio(renderer);
  const key = new DirectionalLight(0xffffff, 1.55); key.position.set(-2.2, 2.2, 5); scene.add(key);

  // Smaller labels on touch screens, so iPhones don't run out of memory
  const light = matchMedia('(pointer: coarse)').matches;
  const loader = new TextureLoader(), load = async src => {
    const url = IMG[light && src.startsWith('can') ? `${src}S` : src];
    // Some viewers' frames refuse direct cross-origin textures; a blob copy always works
    const t = await loader.loadAsync(url).catch(async () => loader.loadAsync(URL.createObjectURL(await (await fetch(url)).blob())));
    t.colorSpace = SRGBColorSpace; t.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
    return t;
  };
  const [red, yel, grn, ...nuts] = await Promise.all(['canRed', 'canYel', 'canGrn', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'chilli'].map(load));
  const cans = {main: makeCan(red, .365, 1.9, 0xe31f26), left: makeCan(yel, .365, 1.9, 0xffcb04), right: makeCan(grn, .365, 1.9, 0x94ba3e)};
  const soft = blurTexture();
  for (const c of Object.values(cans)) {
    // Soft shadow thrown on the page behind
    c.shade = new Mesh(new PlaneGeometry(c.r * 4.6, c.h * 1.4), new MeshBasicMaterial({map: soft, transparent: true, opacity: .34, depthWrite: false, toneMapped: false}));
    c.shade.renderOrder = -1; scene.add(c.shade, c);
  }

  // Makhana: a pile inside the can, and a burst that jumps out of it
  const M = cans.main, sprite = (map, s) => { const m = new Sprite(new SpriteMaterial({map, alphaTest: .35, transparent: true, toneMapped: false})); m.scale.setScalar(s); return m; };
  const pile = new Group();
  for (let i = 0; i < 13; i++) { const a = i * 2.4, d = i ? .1 + (i % 3) * .06 : 0, m = sprite(nuts[i % 6], .25); m.position.set(Math.sin(a) * d, M.h / 2 - .14 - (i % 4) * .015, Math.cos(a) * d); m.material.rotation = a; pile.add(m); }
  M.spin.add(pile);
  const burst = Array.from({length: 20}, (_, i) => {
    const m = sprite(nuts[i % 7], i % 7 === 6 ? .4 : .24 + (i * 5 % 4) * .035); m.visible = false; scene.add(m);
    return {m, a: rnd(i) * 2 - 1, up: .1 + rnd(i + 50) * .85 * (1 - Math.abs(rnd(i) - .5)), z: (i * .29 % 1) * .9, lag: (i * .43 % 1) * .3, spin: (i % 2 ? 1 : -1) * (1 + i % 3)};
  });

  let W = 1, H = 1, vw = 1, vh = 1, small = false;
  const size = () => {
    const b = canvas.getBoundingClientRect(); W = b.width; H = b.height; if (!W || !H) return;
    small = W <= 800; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    vh = 2 * DIST * Math.tan(camera.fov * Math.PI / 360); vw = vh * camera.aspect;
  };
  size(); const resizer = new ResizeObserver(() => { size(); draw(0); }); resizer.observe(canvas);

  const put = (c, x, y, h, rx, rz, ry, dark = 1) => {
    const s = h * vh / 1.96;
    c.position.set(x * vw, y * vh, 0); c.scale.setScalar(s);
    c.lean.rotation.set(rx, 0, rz); c.spin.rotation.y = ry;
    c.shade.position.set(x * vw + s * .26, y * vh - s * .16, -s * .7); c.shade.scale.setScalar(s); c.shade.rotation.z = rz;
    c.shade.material.opacity = .34 * dark;
  };

  let t = null, mx = 0, my = 0, px = 0, py = 0, clock = 0, last = -1;
  const onMove = e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; } };
  addEventListener('pointermove', onMove, {passive: true});
  const target = () => clamp(-root.getBoundingClientRect().top / H, -1, 11);

  function draw(dt) {
    const want = target();
    t = t === null || Math.abs(want - t) > 2.5 ? want : mix(want, t, Math.exp(-dt * 7));
    clock += dt; px = mix(mx, px, Math.exp(-dt * 5)); py = mix(my, py, Math.exp(-dt * 5));
    let [, x, y, h, rx, rz, ry] = at(small ? TALL : WIDE, t); const bob = Math.sin(clock * 1.3);
    // Portrait tablets: shrink the can so it never reaches the copy
    if (!small) h *= Math.min(1, W / H / 1.3);
    if (small && H < 740) { y += h * .09; h *= .82; }   // short phones: smaller can, same top edge
    const enter = smooth(clamp(-t * 1.1)), open = smooth(clamp((t - 6.02) / .4)) * (1 - smooth(clamp((t - 7.1) / .35)));
    // On the way in, the can spins upright; the canvas scrolls with the page until it sticks
    put(M, x, y - enter * .04 + bob * .006, h, rx + py * .22, rz + bob * .012 - enter * .5, ry + px * .5 - enter * 2.5);

    // Lid flips off, makhana jump out
    M.lid.position.set(open * .85, M.lid.userData.y + Math.sin(open * Math.PI * .62) * (small ? .3 : .72), -open * .35);
    M.lid.rotation.set(-open * 1.1, 0, -open * 2.3);
    pile.visible = open > .01;
    const jump = clamp((t - 6.12) / .7), gone = smooth(clamp((t - 7) / .5));
    burst.forEach(b => {
      const q = clamp((jump - b.lag * .6) / (1 - b.lag * .6)), k = 1 - (1 - q) ** 3;
      b.m.visible = q > 0 && gone < 1; if (!b.m.visible) return;
      const s = M.scale.x, wide = small ? .4 : .19;
      b.m.position.set(x * vw + b.a * wide * vw * k, y * vh + s * .8 + b.up * vh * (small ? .075 : .32) * Math.sin(k * 1.9) + Math.sin(clock * 1.1 + b.lag * 30) * .02 + gone * vh * .7, (b.z - .3) * k * 1.6 + s * .1);
      b.m.scale.setScalar((b.m.material.map === nuts[6] ? .42 : .27) * s * (.7 + b.z * .5)); b.m.material.rotation = b.spin * k * 1.6 + clock * .12 * b.spin;
    });

    // Three in a row
    const j = clamp((t - 7.55) / .6), g = small ? .31 : .2;
    for (const [c, d] of [[cans.left, -1], [cans.right, 1]]) {
      c.visible = c.shade.visible = j > 0;
      if (j > 0) put(c, x + d * g, y - (small ? .02 : .015) - (1 - back(j)) * .95 + Math.sin(clock * 1.3 + d) * .006, h * .94, .1 + py * .22, -d * .07, d * (1 - smooth(j)) * 3.4 + d * .16 + px * .5);
    }
    const panel = clamp(Math.floor((t + .45) / 2), -1, 4);
    if (panel !== last) { last = panel; onPanel?.(panel); }
    // Safari can keep drawing into an old, tiny area after a jump: reset the drawing area every frame
    gl.viewport(0, 0, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.viewport(0, 0, canvas.width, canvas.height);
    renderer.render(scene, camera);
  }

  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); root.classList.remove('three'); root.classList.add('flat'); });
  let seen = false, before = 0, raf = 0;
  const loop = now => { raf = 0; if (!seen) return; const dt = Math.min(.05, (now - before) / 1000); before = now; draw(dt); raf = requestAnimationFrame(loop); };
  const viewer = new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen && !raf) { before = performance.now(); raf = requestAnimationFrame(loop); } else if (!seen) t = null; }, {rootMargin: '10%'});
  viewer.observe(root);
  draw(0);
  // Clean-up when the reader leaves the page
  return {
    destroy() {
      seen = false; cancelAnimationFrame(raf); viewer.disconnect(); resizer.disconnect();
      removeEventListener('pointermove', onMove); renderer.dispose();
    },
  };
}
