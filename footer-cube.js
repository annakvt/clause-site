/* Footer cube: the draggable see-through cube with a decision tree inside (#fcube, rendered by components.js).
   Load after the three.js import map:  <script type="module" src="../footer-cube.js"></script> */
import * as THREE from 'three';
/* Footer cube only: the decision tree (makeTree, glyph and line materials) copied from the home page's hero module. */
const CFG = { spinSpeed: 0.11, tilt: 0.42, digitColor: [0.85, 0.845, 0.80] };
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CHARS = '0123456789.<>=?:-+x#y[]|';
const CH = {}; [...CHARS].forEach((c, i) => { CH[c] = i; });
function makeAtlas(){
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '400 50px "SF Mono", Menlo, Consolas, "Courier New", monospace';
  [...CHARS].forEach((ch, i) => g.fillText(ch, (i % 8) * 64 + 32, Math.floor(i / 8) * 64 + 35));
  const t = new THREE.CanvasTexture(c);
  t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4;
  return t;
}
const uCamDist = { value: 7 };
const glyphMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { uAtlas: { value: makeAtlas() }, uScale: { value: 500 }, uCamDist, uColor: { value: new THREE.Vector3(...CFG.digitColor) } },
  vertexShader: `
    attribute float aAlpha; attribute float aChar; attribute float aSize;
    uniform float uScale; uniform float uCamDist; varying float vA; varying float vC;
    void main(){
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * mv;
      float depth = max(-mv.z, 0.02);
      gl_PointSize = min(aSize * uScale / depth, 160.0);
      float fog = 1.0 - smoothstep(uCamDist - 1.1, uCamDist + 1.4, depth) * 0.8;
      vA = aAlpha * fog * smoothstep(0.04, 0.18, depth); vC = aChar;
      if (vA < 0.004) gl_PointSize = 0.0;
    }`,
  fragmentShader: `
    uniform sampler2D uAtlas; uniform vec3 uColor; varying float vA; varying float vC;
    void main(){
      vec2 pc = mix(vec2(0.04), vec2(0.96), gl_PointCoord);
      float col = mod(vC, 8.0), row = floor(vC / 8.0 + 0.001);
      vec2 uv = vec2((col + pc.x) / 8.0, 1.0 - (row + pc.y) / 4.0);
      float a = texture2D(uAtlas, uv).a * vA;
      if (a < 0.01) discard;
      gl_FragColor = vec4(uColor * a, a);
    }`,
});
const lineMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { uCamDist, uColor: { value: new THREE.Vector3(0.62, 0.60, 0.54) }, uLitColor: { value: new THREE.Vector3(0.8796, 1.0, 0.0953) } },
  vertexShader: `
    attribute float aAlpha; attribute float aMix; uniform float uCamDist; varying float vA; varying float vMix;
    void main(){
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * mv;
      vA = aAlpha * (1.0 - smoothstep(uCamDist - 1.1, uCamDist + 1.4, -mv.z) * 0.8);
      vMix = aMix;
    }`,
  fragmentShader: `uniform vec3 uColor; uniform vec3 uLitColor; varying float vA; varying float vMix; void main(){ vec3 col = mix(uColor, uLitColor, vMix); gl_FragColor = vec4(col * vA, vA); }`,
});

class Glyphs {
  constructor(n, parent, mat = glyphMat){
    this.n = n; this.pos = new Float32Array(n * 3); this.a = new Float32Array(n);
    this.c = new Float32Array(n); this.s = new Float32Array(n).fill(0.06);
    const g = this.geo = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.a, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aChar', new THREE.BufferAttribute(this.c, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.s, 1).setUsage(THREE.DynamicDrawUsage));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3);
    const o = new THREE.Points(g, mat); o.frustumCulled = false; parent.add(o);
  }
  set(i, x, y, z, a, c, s){
    const p = this.pos; p[i*3] = x; p[i*3+1] = y; p[i*3+2] = z; this.a[i] = a;
    if (c !== undefined) this.c[i] = c; if (s !== undefined) this.s[i] = s;
  }
  hideFrom(i){ for (; i < this.n; i++) this.a[i] = 0; }
  commit(){ for (const k in this.geo.attributes) this.geo.attributes[k].needsUpdate = true; }
}
class Lines {
  constructor(n, parent, mat = lineMat){
    this.n = n; this.pos = new Float32Array(n * 6); this.a = new Float32Array(n * 2); this.m = new Float32Array(n * 2);
    const g = this.geo = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.a, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aMix', new THREE.BufferAttribute(this.m, 1).setUsage(THREE.DynamicDrawUsage));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3);
    const o = new THREE.LineSegments(g, mat); o.frustumCulled = false; parent.add(o);
  }
  seg(i, a, b, al, al2, mix = 0){
    const p = this.pos, o = i * 6;
    p[o] = a.x; p[o+1] = a.y; p[o+2] = a.z; p[o+3] = b.x; p[o+4] = b.y; p[o+5] = b.z;
    this.a[i*2] = al; this.a[i*2+1] = al2 === undefined ? al : al2;
    this.m[i*2] = mix; this.m[i*2+1] = mix;
  }
  hideFrom(i){ for (; i < this.n; i++) { this.a[i*2] = 0; this.a[i*2+1] = 0; } }
  commit(){ this.geo.attributes.position.needsUpdate = true; this.geo.attributes.aAlpha.needsUpdate = true; this.geo.attributes.aMix.needsUpdate = true; }
}
const camRight = new THREE.Vector3(1, 0, 0);
function text(G, i, str, x, y, z, a, s){
  const w = s * 0.6, n = str.length;
  for (let k = 0; k < n; k++) {
    const o = (k - (n - 1) / 2) * w, ch = str[k];
    G.set(i + k, x + camRight.x * o, y + camRight.y * o, z + camRight.z * o, ch === ' ' ? 0 : a, CH[ch] ?? 0, s);
  }
  return i + n;
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ss = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };

/* Decision tree: bit-vectors fall through a 3D tree of tests and land in counting leaves */
function makeTree(gm = glyphMat, lm = lineMat){
  const grp = new THREE.Group();
  const ys = [0.7, 0.36, 0.02, -0.32, -0.62];
  const spread = [null, [0.46, 0], [0, 0.42], [0.24, 0], [0, 0.2]];
  const all = [], leaves = [], internals = [];
  function build(lvl, x, z, parent){
    const nd = { lvl, p: V(x, ys[lvl], z), parent, kids: [], glow: 0, edge: 0, flash: 0 };
    all.push(nd);
    if (lvl < 4) {
      nd.feat = (Math.random() * 6) | 0; nd.label = `x${nd.feat}=1?`; internals.push(nd);
      const [dx, dz] = spread[lvl + 1];
      nd.kids = [build(lvl + 1, x - dx, z - dz, nd), build(lvl + 1, x + dx, z + dz, nd)];
    } else { nd.cls = leaves.length % 3 === 1 ? 0 : (Math.random() < 0.5 ? 1 : 0); nd.count = 0; leaves.push(nd); }
    return nd;
  }
  const root = build(0, 0, 0, null);
  for (const nd of all) {
    const pts = nd.parent
      ? (() => { const a = nd.parent.p, my = a.y - 0.11; return [a.clone(), V(a.x, my, a.z), V(nd.p.x, my, nd.p.z), nd.p.clone()]; })()
      : [V(0, 0.97, 0), nd.p.clone()];
    const lens = []; let total = 0;
    for (let k = 0; k < pts.length - 1; k++) { const l = pts[k].distanceTo(pts[k + 1]); lens.push(l); total += l; }
    nd.path = { pts, lens, total };
  }
  const at = (path, d, out) => {
    let k = 0; while (k < path.lens.length - 1 && d > path.lens[k]) { d -= path.lens[k]; k++; }
    return out.copy(path.pts[k]).lerp(path.pts[k + 1], Math.min(1, d / path.lens[k]));
  };
  const NP = 28, FEAT = 6;
  const packets = [...Array(NP)].map(() => ({ on: false, bits: new Uint8Array(FEAT), node: root, d: 0, str: '' }));
  let spawnT = 0, total = 0;
  const G = new Glyphs(internals.length * 5 + leaves.length * 7 + NP * FEAT, grp, gm);
  const L = new Lines(all.length * 3 + leaves.length, grp, lm);
  const _p = V(0, 0, 0), _q = V(0, 0, 0);
  function update(t, dt){
    spawnT -= dt;
    if (spawnT <= 0) {
      spawnT = 0.3;
      const pk = packets.find(p => !p.on);
      if (pk) { for (let k = 0; k < FEAT; k++) pk.bits[k] = Math.random() < 0.5 ? 1 : 0; pk.str = pk.bits.join(''); pk.on = true; pk.node = root; pk.d = 0; }
    }
    const decay = Math.exp(-dt * 1.6);
    for (const nd of all) { nd.glow *= decay; nd.edge *= decay; nd.flash *= Math.exp(-dt * 2.5); }
    let gi = 0;
    for (const pk of packets) {
      if (!pk.on) continue;
      pk.d += dt * 0.6; pk.node.edge = 1;
      if (pk.d >= pk.node.path.total) {
        const nd = pk.node; nd.glow = 1;
        if (!nd.kids.length) {
          nd.count++; nd.flash = 1; pk.on = false;
          if (++total > 1600) { total = 0; leaves.forEach(l => { l.count = 0; }); }
          continue;
        }
        pk.d -= nd.path.total; pk.node = nd.kids[pk.bits[nd.feat]];
      }
      at(pk.node.path, pk.d, _p);
      gi = text(G, gi, pk.str, _p.x, _p.y, _p.z, 0.95, 0.06);
    }
    for (const nd of internals) gi = text(G, gi, nd.label, nd.p.x, nd.p.y + 0.05, nd.p.z, 0.5 + 0.5 * nd.glow, 0.062);
    for (const lf of leaves) {
      gi = text(G, gi, `y=${lf.cls}`, lf.p.x, lf.p.y - 0.03, lf.p.z, 0.6 + 0.4 * lf.flash, 0.07);
      gi = text(G, gi, String(lf.count).padStart(3, ' ').slice(-3) + ' ', lf.p.x, lf.p.y - 0.1, lf.p.z, 0.5, 0.054);
    }
    G.hideFrom(gi); G.commit();
    let li = 0;
    for (const nd of all) {
      const pts = nd.path.pts, a = 0.2 + 0.7 * nd.edge;
      for (let k = 0; k < pts.length - 1; k++) L.seg(li++, pts[k], pts[k + 1], a, undefined, nd.edge);
    }
    for (const lf of leaves) {
      _q.set(lf.p.x, lf.p.y - 0.15, lf.p.z); _p.set(lf.p.x, _q.y - Math.min(0.2, lf.count * 0.0025), lf.p.z);
      L.seg(li++, _q, _p, 0.55, 0.15);
    }
    L.hideFrom(li); L.commit();
  }
  return { grp, update };
}
const AX_X = V(1, 0, 0), AX_Y = V(0, 1, 0);

/* ---------------------------------------------------------------
/* ---------------------------------------------------------------
   Footer cube: the same box, its sides see-through, so the decision tree
   shows all the time. No hover effect; drag to turn it.
---------------------------------------------------------------- */
{
  const fc = document.getElementById('fcube');
  const fr = new THREE.WebGLRenderer({ canvas: fc, antialias: true, alpha: true });
  fr.setClearColor(0x000000, 0);
  const fcam = new THREE.PerspectiveCamera(30, 1, 0.1, 50); fcam.position.set(0, 0, 7.2);
  const fscene = new THREE.Scene();
  const fTilt = new THREE.Group(); fscene.add(fTilt);
  const fSpin = new THREE.Group(); fTilt.add(fSpin);
  // faint glass faces and crisp edges
  fSpin.add(new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.035, side: THREE.DoubleSide, depthWrite: false })));
  fSpin.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2, 2, 2)), new THREE.LineBasicMaterial({ color: 0xCDCBC1, transparent: true, opacity: 0.55 })));
  const fG = glyphMat.clone(), fL = lineMat.clone();
  fG.uniforms.uAtlas.value = glyphMat.uniforms.uAtlas.value;
  fG.uniforms.uCamDist = { value: 7.2 }; fL.uniforms.uCamDist = fG.uniforms.uCamDist;
  // the hero converts its interior to screen colour in a final pass; drawn straight to the page here, the glyphs and
  // branches get the same lift so they read as brightly
  fG.uniforms.uColor.value.set(0.95, 0.945, 0.92); fL.uniforms.uColor.value.set(0.85, 0.84, 0.80); fL.uniforms.uLitColor.value.set(0.9451, 1.0, 0.3412);   // drawn straight to the page: sRGB values, accent #F1FF57
  fG.fragmentShader = fG.fragmentShader.replace('gl_FragColor = vec4(uColor * a, a);', 'a = sqrt(a); gl_FragColor = vec4(uColor * a, a);');
  fL.fragmentShader = fL.fragmentShader.replace('gl_FragColor = vec4(col * vA, vA);', 'float b = sqrt(vA); gl_FragColor = vec4(col * b, b);');
  const ftree = makeTree(fG, fL); fSpin.add(ftree.grp);
  const fo = new THREE.Quaternion().setFromAxisAngle(AX_Y, 0.6);
  const fq1 = new THREE.Quaternion(), fq2 = new THREE.Quaternion(), fwq = new THREE.Quaternion(), saveRight = new THREE.Vector3();
  const turn = (ax, ay) => { fq1.setFromAxisAngle(AX_Y, ax); fq2.setFromAxisAngle(AX_X, ay); fo.premultiply(fq2).premultiply(fq1).normalize(); };
  function fsize(){
    const w = fc.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2);
    fr.setPixelRatio(dpr); fr.setSize(w, w, false);
    fG.uniforms.uScale.value = (w * dpr * 0.5) / Math.tan(THREE.MathUtils.degToRad(fcam.fov) / 2);
  }
  new ResizeObserver(fsize).observe(fc); fsize();
  const fd = { on: false, id: null, lx: 0, ly: 0, vx: 0, vy: 0, lt: 0 };
  fc.addEventListener('pointerdown', e => { fd.on = true; fd.id = e.pointerId; fd.lx = e.clientX; fd.ly = e.clientY; fd.vx = fd.vy = 0; fd.lt = performance.now(); fc.setPointerCapture(e.pointerId); fc.classList.add('dragging'); });
  fc.addEventListener('pointermove', e => {
    if (!fd.on || e.pointerId !== fd.id) return;
    const dx = e.clientX - fd.lx, dy = e.clientY - fd.ly, now = performance.now(), ms = Math.max(1, now - fd.lt);
    turn(dx * 0.008, dy * 0.008); fd.vx = dx * 0.008 / ms * 1000; fd.vy = dy * 0.008 / ms * 1000;
    fd.lx = e.clientX; fd.ly = e.clientY; fd.lt = now;
  });
  const fend = e => { if (!fd.on || e.pointerId !== fd.id) return; if (performance.now() - fd.lt > 80) fd.vx = fd.vy = 0; fd.on = false; fc.classList.remove('dragging'); };
  fc.addEventListener('pointerup', fend); fc.addEventListener('pointercancel', fend);
  let fvis = false;
  new IntersectionObserver(([e]) => { const was = fvis; fvis = e.isIntersecting; if (fvis && !was) { fclock.getDelta(); requestAnimationFrame(floop); } }).observe(fc);
  const fclock = new THREE.Clock();
  function floop(){
    if (!fvis) return;
    requestAnimationFrame(floop);
    const dt = Math.min(fclock.getDelta(), 0.05), t = fclock.elapsedTime;
    if (!fd.on) { const k = Math.pow(0.04, dt); fd.vx *= k; fd.vy *= k; turn((fd.vx + (reduceMotion ? 0.02 : CFG.spinSpeed)) * dt, fd.vy * dt); }
    fTilt.rotation.set(CFG.tilt, 0, 0); fSpin.quaternion.copy(fo);
    // labels in the tree face the screen: point the shared text direction at this cube while it updates
    saveRight.copy(camRight);
    fSpin.updateWorldMatrix(true, false); fSpin.getWorldQuaternion(fwq).invert(); camRight.set(1, 0, 0).applyQuaternion(fwq);
    ftree.update(reduceMotion ? t * 0.4 : t, dt);
    camRight.copy(saveRight);
    fr.render(fscene, fcam);
  }
}
