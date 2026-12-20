/* EnerFab — 3D model of a biomass gasifier plant.
   Built from simple shapes (no model file), modelled on EnerFab's own plant
   drawing and photos: fuelwood store, orange hopper on an aluminium-clad
   reactor with a steel platform, gas pipework, a producer-gas flame and a
   gas engine generator. Glowing particles show the gas flowing.

   Two modes:
   - [data-plant3d][data-tour]  scroll-driven camera tour (home page). The
     enclosing .tour section and its .step blocks drive the camera.
   - [data-plant3d]             free orbit with clickable hotspots.
   The scene sits in its own plantation. On the tour it turns to night at the
   flame step, because a producer-gas flame burns violet and shows best in the dark.
   A fallback <img> inside the mount stays visible if WebGL is unavailable. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Wording taken from efpl.org
const PARTS = {
  fuelwood: { title: 'Fuelwood', text: 'Gliricidia, Ipil Ipil, cinnamon, timber off-cuts and coconut shells, from EnerFab’s plantation and a collection network of 3,000 farmers.' },
  hopper: { title: 'Hopper', text: 'Fuelwood sticks are chopped into small pieces for the gasifier. The EnerFab DM500 wood chopper processes 500 kg of fuelwood per hour.' },
  reactor: { title: 'Reactor', text: 'Gasification converts solid fuel into a combustible gas: producer gas.' },
  flame: { title: 'Producer gas flame', text: 'For heat, the gas is piped just like LPG to a burner on a boiler, furnace, kiln or dryer.' },
  engine: { title: 'Engine', text: 'For electricity, producer gas runs an internal combustion engine that turns a generator. EnerFab installed one that makes 200 kW from waste wood.' }
};

function mount(el) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { el.classList.add('no-3d'); return; }
  if (!renderer.getContext()) { el.classList.add('no-3d'); return; }

  const tourMode = el.hasAttribute('data-tour');
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', '3D model of an EnerFab biomass gasifier plant: fuelwood, hopper, reactor, producer gas flame and engine.');
  el.appendChild(renderer.domElement);
  // If the graphics chip gives up, go back to the still picture until it recovers.
  renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); renderer.domElement.style.display = 'none'; el.classList.add('no-3d'); });
  renderer.domElement.addEventListener('webglcontextrestored', () => { renderer.domElement.style.display = ''; el.classList.remove('no-3d'); });

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 180);

  /* ---------- materials ---------- */
  const M = {
    clad: new THREE.MeshStandardMaterial({ color: 0xc8cecd, metalness: 0.85, roughness: 0.3 }),
    orange: new THREE.MeshStandardMaterial({ color: 0xe5621c, metalness: 0.25, roughness: 0.42 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x26312c, metalness: 0.55, roughness: 0.5 }),
    pipe: new THREE.MeshStandardMaterial({ color: 0x252a28, metalness: 0.6, roughness: 0.38 }),
    stainless: new THREE.MeshStandardMaterial({ color: 0xdfe3e2, metalness: 1, roughness: 0.2 }),
    vessel: new THREE.MeshStandardMaterial({ color: 0x55605a, metalness: 0.4, roughness: 0.45 }),
    green: new THREE.MeshStandardMaterial({ color: 0x2c8a3c, metalness: 0.3, roughness: 0.45 }),
    grille: new THREE.MeshStandardMaterial({ color: 0x1a201c, metalness: 0.5, roughness: 0.6 }),
    slab: new THREE.MeshStandardMaterial({ color: 0xa9ada6, metalness: 0, roughness: 0.95 }),
    grate: new THREE.MeshStandardMaterial({ color: 0x2b322e, metalness: 0.5, roughness: 0.55 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x8a6440, roughness: 0.85 }),
    woodEnd: new THREE.MeshStandardMaterial({ color: 0xc9a273, roughness: 0.8 }),
    leaf: new THREE.MeshStandardMaterial({ color: 0x3f9a46, roughness: 0.7 }),
    roof: new THREE.MeshStandardMaterial({ color: 0x7fb03f, metalness: 0.6, roughness: 0.4, side: THREE.DoubleSide }),
    glow: new THREE.MeshStandardMaterial({ color: 0x331100, emissive: 0xff6a1a, emissiveIntensity: 2.4 })
  };

  const plant = new THREE.Group();
  scene.add(plant);
  const add = (geo, mat, x, y, z, parent = plant) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true; m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const cyl = (rt, rb, h, seg = 36) => new THREE.CylinderGeometry(rt, rb, h, seg);
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

  /* ---------- ground ---------- */
  const slab = add(box(12.4, 0.16, 5.6), M.slab, 0.2, -0.08, -0.2);
  slab.castShadow = false;
  const rnd = (n) => { const r = Math.sin(n * 127.1) * 43758.5453; return r - Math.floor(r); };
  const canvas = (size) => { const c = document.createElement('canvas'); c.width = c.height = size; return [c, c.getContext('2d')]; };
  // Grass worn down to red laterite earth round the slab and along the track.
  {
    const S = small ? 1024 : 2048, [c, g] = canvas(S), U = S / 60;   // canvas covers 60 x 60 units
    g.fillStyle = '#5d8040'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < (small ? 9000 : 22000); i++) {
      g.fillStyle = ['rgba(46,74,30,.22)', 'rgba(128,152,74,.2)', 'rgba(150,110,66,.13)'][i % 3];
      g.beginPath(); g.ellipse(rnd(i) * S, rnd(i + .37) * S, (0.04 + rnd(i + .7) * 0.16) * U, (0.04 + rnd(i + .9) * 0.1) * U, rnd(i) * 6, 0, 7); g.fill();
    }
    const soil = (x, z, r, a) => {
      const X = S / 2 + x * U, Y = S / 2 + z * U, gr = g.createRadialGradient(X, Y, 0, X, Y, r * U);
      gr.addColorStop(0, `rgba(142,104,76,${a})`); gr.addColorStop(0.55, `rgba(138,106,78,${a * 0.75})`); gr.addColorStop(1, 'rgba(130,108,78,0)');
      g.fillStyle = gr; g.fillRect(X - r * U, Y - r * U, 2 * r * U, 2 * r * U);
    };
    for (let i = 0; i < 150; i++) soil(-7.5 + rnd(i + 20) * 15.6, -3.8 + rnd(i + 40) * 8.2, 1 + rnd(i + 60) * 1.5, 0.3);
    for (let i = 0; i < 120; i++) soil(5 + i * 0.1 + Math.sin(i * 0.05) * 2, 3.5 + i * 0.22, 1.4 + rnd(i) * 0.7, 0.3);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ map: tex, roughness: 1, envMapIntensity: 0.4 }));
    patch.rotation.x = -Math.PI / 2; patch.position.y = -0.16; patch.receiveShadow = true; scene.add(patch);
    const land = new THREE.Mesh(new THREE.CircleGeometry(84, 64), new THREE.MeshStandardMaterial({ color: 0x5d8040, roughness: 1, envMapIntensity: 0.4 }));
    land.rotation.x = -Math.PI / 2; land.position.y = -0.2; scene.add(land);
  }

  /* ---------- the plantation: rows of coppiced Gliricidia ----------
     Each tree is a few stems and a crown of cards carrying drawn pinnate leaves. */
  {
    const [c, g] = canvas(256);
    for (let i = 0; i < 13; i++) {
      g.save(); g.translate(128, 128); g.rotate((i / 13) * 6.283 + rnd(i) * 0.4);
      const L = 84 + rnd(i + 2) * 38;
      g.strokeStyle = '#8f9a5c'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L / 2, 8, L, 0); g.stroke();
      for (let k = 2; k <= 8; k++) for (const side of [-1, 1]) {
        const v = 200 + rnd(i * 9 + k) * 55;
        g.fillStyle = `rgb(${v * 0.86},${v},${v * 0.66})`;
        g.save(); g.translate((k / 8) * L, side * 8); g.rotate(side * 1.05); g.beginPath(); g.ellipse(8, 0, 14, 6, 0, 0, 7); g.fill(); g.restore();
      }
      g.restore();
    }
    const leaves = new THREE.CanvasTexture(c); leaves.colorSpace = THREE.SRGBColorSpace; leaves.anisotropy = 4;
    const P = [], N = [], UV = [], C = [], I = [];
    const a = new THREE.Vector3(), n = new THREE.Vector3(), e = new THREE.Euler(), qt = new THREE.Quaternion();
    const cards = small ? 20 : 34;
    for (let i = 0; i < cards; i++) {
      const y = 1 - 2 * ((i + 0.5) / cards), r = Math.sqrt(1 - y * y), th = i * 2.39996;
      const k = 0.5 + rnd(i + 4) * 0.5;
      const cx = Math.cos(th) * r * 0.72 * k, cy = 1.55 + y * 0.8 * k, cz = Math.sin(th) * r * 0.72 * k, h = 0.46 + rnd(i) * 0.2;
      qt.setFromEuler(e.set(rnd(i + 1) * 3, rnd(i + 2) * 6.3, rnd(i + 3) * 3));
      const base = P.length / 3, shade = 0.42 + 0.58 * Math.min(1, Math.max(0, (cy - 0.75) / 1.5)) * (0.75 + 0.25 * k);
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, w]) => {
        a.set(u * h, w * h, 0).applyQuaternion(qt); a.x += cx; a.y += cy; a.z += cz; P.push(a.x, a.y, a.z);
        n.set(a.x, (a.y - 1.2) * 1.1, a.z).normalize(); N.push(n.x, n.y, n.z);   // lit as one round crown
        UV.push((u + 1) / 2, (w + 1) / 2); C.push(shade, shade, shade);
      });
      I.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); geo.setIndex(I);
    const spots = [], gapX = small ? 1.75 : 1.45, gapZ = small ? 2.2 : 1.85;
    for (let x = -30; x <= 32; x += gapX) for (let z = -32; z <= 14; z += gapZ) {
      const yard = x > -8.8 && x < 9.4 && z > -5.4;
      const front = z > 0.5 && x > -15 && x < 24;      // keep the camera's side open
      if (!yard && !front) spots.push([x, z]);
    }
    // one-sided lighting: both faces of a leaf card use the crown normal
    const leafMat = new THREE.MeshLambertMaterial({ map: leaves, alphaTest: 0.45, side: THREE.DoubleSide, vertexColors: true });
    leafMat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize( vNormal );\nvec3 nonPerturbedNormal = normal;'); };
    const crowns = new THREE.InstancedMesh(geo, leafMat, spots.length);
    const stems = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.035, 0.05, 1.5, 5).translate(0, 0.75, 0), new THREE.MeshLambertMaterial({ color: 0x6b6250 }), spots.length * 2);
    const m4 = new THREE.Matrix4(), tint = new THREE.Color(), rot = new THREE.Quaternion(), at = new THREE.Vector3(), sc = new THREE.Vector3();
    spots.forEach(([x, z], i) => {
      const k = 0.85 + rnd(i) * 0.5;
      at.set(x + (rnd(i + 3) - 0.5) * 0.4, -0.16, z + (rnd(i + 5) - 0.5) * 0.35);
      m4.compose(at, rot.setFromEuler(e.set(0, rnd(i + 9) * 6.28, 0)), sc.set(k, k * (0.9 + rnd(i + 13) * 0.3), k));
      crowns.setMatrixAt(i, m4);
      crowns.setColorAt(i, tint.setHSL(0.245 + rnd(i + 7) * 0.06, 0.5, 0.3 + rnd(i + 11) * 0.13));
      for (let b = 0; b < 2; b++) { m4.compose(at, rot.setFromEuler(e.set((rnd(i + b) - 0.5) * 0.5, 0, (b - 0.5) * 0.5)), sc.set(k, k, k)); stems.setMatrixAt(i * 2 + b, m4); }
    });
    crowns.receiveShadow = !small; crowns.castShadow = !small;
    scene.add(crowns, stems);
  }

  /* ---------- hill country behind: three ridgelines, paler with distance ---------- */
  const ridges = [[46, 6, 0x4f7a55, 3], [58, 10.5, 0x6d9683, 11], [72, 16, 0x93b6b4, 23]].map(([r, h, colour, seed]) => {
    const P = [], I = [], SEG = 720;
    for (let i = 0; i <= SEG; i++) {
      const a = (i / SEG) * Math.PI * 2;
      const y = h * (0.5 + 0.26 * Math.sin(a * 5 + seed) + 0.17 * Math.sin(a * 11 + seed * 2) + 0.08 * Math.sin(a * 23 + seed * 3) + 0.025 * Math.sin(a * 61 + seed));
      P.push(Math.cos(a) * r, -1, Math.sin(a) * r, Math.cos(a) * r, Math.max(0.8, y), Math.sin(a) * r);
      if (i < SEG) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setIndex(I);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: colour, side: THREE.DoubleSide, fog: false }));
    scene.add(m);
    return { m, day: new THREE.Color(colour), night: new THREE.Color(0x120e26).lerp(new THREE.Color(0x221a42), r / 72 - 0.6) };
  });

  /* ---------- sky: a dome whose horizon is the fog colour, so land fades into air ---------- */
  const DAY = { low: new THREE.Color(0xe4f0ee), high: new THREE.Color(0x6fb0cf) };
  const NIGHT = { low: new THREE.Color(0x1a1433), high: new THREE.Color(0x07060f) };
  const sky = { low: { value: DAY.low.clone() }, high: { value: DAY.high.clone() } };
  scene.fog = new THREE.Fog(0xe4f0ee, 30, 90);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(85, 32, 20), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: sky,
    vertexShader: 'varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'uniform vec3 low; uniform vec3 high; varying float h; void main(){ gl_FragColor = vec4(mix(low, high, smoothstep(.0, .55, h)), 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
  }));
  scene.add(dome);

  /* ---------- fuelwood store with curved roof, as in EnerFab's plant drawing ---------- */
  const WX = -4.6;
  const logGeo = cyl(0.07, 0.07, 1.2, 10);
  for (let row = 0; row < 6; row++) {
    for (let i = 0; i < 10 - row; i++) {
      const lg = add(logGeo, [M.wood, M.woodEnd, M.woodEnd], WX - 0.7 + i * 0.15 + row * 0.075, 0.07 + row * 0.13, 0.2 + Math.sin(i * 7.3 + row) * 0.05);
      lg.rotation.x = Math.PI / 2;
    }
  }
  for (let i = 0; i < 6; i++) {
    const l = add(new THREE.IcosahedronGeometry(0.22, 0), M.leaf, WX + 0.75 + (i % 3) * 0.25, 0.2 + Math.floor(i / 3) * 0.22, -0.9 + (i % 2) * 0.2);
    l.rotation.set(i, i * 2, 0);
  }
  [[-1.1, -1.4], [1.1, -1.4], [-1.1, 1.4], [1.1, 1.4]].forEach(([dx, dz]) => add(box(0.08, 2.2, 0.08), M.steel, WX + dx, 1.1, dz));
  const roof = add(new THREE.CylinderGeometry(1.25, 1.25, 3.0, 32, 1, true, Math.PI / 2, Math.PI), M.roof, WX, 2.16, 0);
  roof.rotation.x = Math.PI / 2; roof.scale.set(1, 1, 0.45);

  /* ---------- reactor + hopper ---------- */
  const RX = -2.2;
  [[-0.55, -0.55], [0.55, -0.55], [-0.55, 0.55], [0.55, 0.55]].forEach(([dx, dz]) => add(box(0.09, 0.9, 0.09), M.steel, RX + dx, 0.45, dz));
  add(cyl(0.78, 0.3, 0.6), M.clad, RX, 1.15, 0);
  add(cyl(0.26, 0.26, 0.25), M.steel, RX, 0.78, 0);
  add(cyl(0.82, 0.82, 2.0, 48), M.clad, RX, 2.45, 0);
  add(cyl(0.9, 0.9, 0.08, 48), M.steel, RX, 3.47, 0);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    add(cyl(0.025, 0.025, 0.12, 8), M.steel, RX + Math.cos(a) * 0.86, 3.5, Math.sin(a) * 0.86);
  }
  add(cyl(0.66, 0.78, 0.75, 48), M.orange, RX, 3.88, 0);
  add(cyl(0.22, 0.66, 0.45, 48), M.orange, RX, 4.48, 0);
  add(cyl(0.28, 0.28, 0.08), M.steel, RX, 4.74, 0);
  const port = add(cyl(0.07, 0.07, 0.6, 20), M.orange, RX + 0.62, 3.95, 0.36);
  port.rotation.z = -0.9; port.rotation.x = 0.4;
  const glowPort = add(cyl(0.11, 0.11, 0.06, 28), M.glow, RX + 0.42, 1.95, 0.72);
  glowPort.rotation.x = Math.PI / 2; glowPort.rotation.z = 0.5; glowPort.castShadow = false;
  add(new THREE.TorusGeometry(0.13, 0.025, 10, 28), M.steel, RX + 0.42, 1.95, 0.73).rotation.y = 0.5;
  const fireLight = new THREE.PointLight(0xff7a2a, 3.5, 3.2, 2);
  fireLight.position.set(RX + 0.6, 1.95, 1.05);
  plant.add(fireLight);

  /* ---------- frame, platform, railings, stairs ---------- */
  const PY = 3.3;
  [[-1.05, -1.05], [1.05, -1.05], [-1.05, 1.05], [1.05, 1.05]].forEach(([dx, dz]) => add(box(0.12, PY + 1.15, 0.12), M.steel, RX + dx, (PY + 1.15) / 2, dz));
  add(box(2.2, 0.06, 0.6), M.grate, RX, PY, -0.8);
  add(box(2.2, 0.06, 0.6), M.grate, RX, PY, 0.8);
  add(box(0.6, 0.06, 1.0), M.grate, RX - 0.8, PY, 0);
  add(box(0.6, 0.06, 1.0), M.grate, RX + 0.8, PY, 0);
  const RH = 1.0;
  const rail = (x1, z1, x2, z2) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const r = add(cyl(0.025, 0.025, len, 10), M.steel, (x1 + x2) / 2, PY + RH, (z1 + z2) / 2);
    r.rotation.z = Math.PI / 2; r.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
    const r2 = r.clone(); r2.position.y = PY + RH / 2; plant.add(r2);
  };
  rail(RX - 1.1, -1.1, RX + 1.1, -1.1);
  rail(RX - 1.1, -1.1, RX - 1.1, 1.1);
  rail(RX + 1.1, -1.1, RX + 1.1, 1.1);
  rail(RX - 1.1, 1.1, RX + 0.3, 1.1);
  [[-1.1, -1.1], [0, -1.1], [1.1, -1.1], [-1.1, 0], [1.1, 0], [-1.1, 1.1], [1.1, 1.1], [0.3, 1.1]].forEach(([dx, dz]) =>
    add(cyl(0.025, 0.025, RH, 8), M.steel, RX + dx, PY + RH / 2, dz));
  const stairs = new THREE.Group();
  stairs.position.set(RX + 0.7, 0, 1.1);
  plant.add(stairs);
  const run = 2.4, steps = 13, ang = Math.atan2(PY, run), sLen = Math.hypot(PY, run);
  [0, 0.7].forEach((ox) => { add(box(0.06, 0.18, sLen), M.steel, ox, PY / 2, run / 2, stairs).rotation.x = ang; });
  for (let i = 1; i < steps; i++) { const t = i / steps; add(box(0.66, 0.04, 0.2), M.grate, 0.35, PY * (1 - t), run * t, stairs); }
  add(cyl(0.022, 0.022, sLen, 8), M.steel, 0.72, PY / 2 + 0.9, run / 2, stairs).rotation.x = Math.PI / 2 - ang;

  /* ---------- pipes ---------- */
  function pipeCurve(pts, bend = 0.22) {
    const path = new THREE.CurvePath();
    const P = pts.map((p) => new THREE.Vector3(...p));
    let cur = P[0].clone();
    for (let i = 1; i < P.length - 1; i++) {
      const a = P[i - 1], b = P[i], c = P[i + 1];
      const r = Math.min(bend, a.distanceTo(b) / 2, b.distanceTo(c) / 2);
      const p1 = b.clone().add(a.clone().sub(b).setLength(r));
      const p2 = b.clone().add(c.clone().sub(b).setLength(r));
      path.add(new THREE.LineCurve3(cur, p1));
      path.add(new THREE.QuadraticBezierCurve3(p1, b, p2));
      cur = p2;
    }
    path.add(new THREE.LineCurve3(cur, P[P.length - 1]));
    return path;
  }
  function pipe(pts, r = 0.07) {
    const c = pipeCurve(pts);
    const m = new THREE.Mesh(new THREE.TubeGeometry(c, 100, r, 14, false), M.pipe);
    m.castShadow = true; plant.add(m);
    return c;
  }
  const flange = (x, y, z, rz = 0, r = 0.11) => { add(cyl(r, r, 0.05, 20), M.steel, x, y, z).rotation.z = rz; };

  /* ---------- gas cleaning ---------- */
  const CX = -0.4;
  add(cyl(0.32, 0.32, 0.7), M.stainless, CX, 2.45, 0);
  add(cyl(0.32, 0.07, 0.8), M.stainless, CX, 1.7, 0);
  add(cyl(0.12, 0.12, 0.35), M.stainless, CX, 1.12, 0);
  add(cyl(0.18, 0.18, 0.3), M.vessel, CX, 0.8, 0);
  [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]].forEach(([dx, dz]) => add(box(0.06, 2.3, 0.06), M.steel, CX + dx, 1.15, dz));
  add(box(0.72, 0.06, 0.72), M.steel, CX, 2.1, 0);
  const vessel = (x, h) => {
    add(cyl(0.36, 0.36, h), M.vessel, x, 0.35 + h / 2, -0.15);
    add(new THREE.SphereGeometry(0.36, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), M.vessel, x, 0.35 + h, -0.15);
    [[-0.25, -0.4], [0.25, -0.4], [-0.25, 0.1], [0.25, 0.1]].forEach(([dx, dz]) => add(box(0.05, 0.35, 0.05), M.steel, x + dx, 0.175, dz));
    add(cyl(0.38, 0.38, 0.05), M.steel, x, 0.35 + h * 0.65, -0.15);
  };
  vessel(0.8, 1.9);
  vessel(1.7, 1.6);

  /* ---------- producer gas flame on a stack ---------- */
  const FX = 1.25, FZ = -1.5, FH = 3.1;
  add(cyl(0.09, 0.11, FH, 18), M.pipe, FX, FH / 2, FZ);
  add(cyl(0.15, 0.12, 0.14, 18), M.steel, FX, FH + 0.02, FZ);
  const flameGroup = new THREE.Group();
  flameGroup.position.set(FX, FH + 0.1, FZ);
  plant.add(flameGroup);
  // Violet body, blue root and rose tips, as in EnerFab's own photo of the flame.
  const fire = { t: { value: 0 }, night: { value: 0 } };
  const flame = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.3), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: fire,
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `
      uniform float t, night; varying vec2 u;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p){ return .55 * noise(p) + .3 * noise(p * 2.1) + .15 * noise(p * 4.3); }
      void main(){
        vec2 p = vec2((u.x - .5) * 2., u.y);
        p.x += (fbm(vec2(p.x * 1.6, p.y * 2.2 - t * 1.7)) - .5) * .85 * p.y;
        float w = mix(.2, .5, smoothstep(0., .22, p.y)) * (1. - smoothstep(.18, 1., p.y));
        float tongues = fbm(vec2(p.x * 3.2, p.y * 1.7 - t * 2.1));
        float body = smoothstep(w, w * .15, abs(p.x)) * smoothstep(.12, .62, tongues + .52 - p.y * .75);
        body *= smoothstep(0., .04, p.y);
        vec3 c = mix(vec3(.30, .34, 1.), vec3(.62, .36, 1.), smoothstep(.04, .3, p.y));
        c = mix(c, vec3(1., .46, .72), smoothstep(.28, .75, p.y + tongues * .2));
        c += vec3(.55, .5, .6) * smoothstep(.75, 1., body) * (1. - p.y);
        float a = clamp(body * mix(.82, 1., night), 0., 1.);
        gl_FragColor = vec4(c, a);
        #include <colorspace_fragment>
      }`
  }));
  flame.position.y = 1.12; flame.renderOrder = 3;
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0x8a5cff, opacity: 0 }));
  halo.scale.set(7, 7, 1); halo.position.y = 0.9;
  flameGroup.add(flame, halo);
  const flameLight = new THREE.PointLight(0xa070ff, 4, 14, 1.6);
  flameLight.position.set(FX, FH + 0.5, FZ);
  plant.add(flameLight);

  /* ---------- blower + gas engine generator ---------- */
  add(box(0.5, 0.36, 0.4), M.steel, 2.55, 0.5, 0.35);
  add(cyl(0.3, 0.3, 0.22, 32), M.orange, 2.55, 0.95, 0.35).rotation.x = Math.PI / 2;
  add(box(0.32, 0.26, 0.3), M.green, 2.55, 0.95, 0.66);
  const EX = 4.3;
  add(box(2.3, 0.14, 1.2), M.steel, EX, 0.07, 0);
  add(box(2.1, 1.25, 1.0), M.green, EX, 0.77, 0);
  add(box(0.06, 1.0, 0.86), M.grille, EX + 1.07, 0.75, 0);
  for (let i = 0; i < 9; i++) add(box(0.07, 0.025, 0.86), M.steel, EX + 1.09, 0.32 + i * 0.105, 0);
  for (let i = 0; i < 6; i++) add(box(0.3, 0.02, 0.02), M.grille, EX - 0.6 + i * 0.12, 1.0, 0.51);
  add(box(0.5, 0.36, 0.04), M.grille, EX - 0.3, 0.7, 0.51);
  add(cyl(0.07, 0.07, 1.0, 16), M.pipe, EX + 0.6, 1.9, -0.25);
  add(cyl(0.1, 0.07, 0.12, 16), M.pipe, EX + 0.6, 2.42, -0.25);

  /* ---------- gas line ---------- */
  const segs = [
    pipe([[RX + 0.8, 2.6, 0], [CX - 0.75, 2.6, 0], [CX - 0.75, 2.6, 0.3], [CX - 0.05, 2.6, 0.26]], 0.085),
    pipe([[CX, 2.8, 0], [CX, 3.25, 0], [0.8, 3.25, 0], [0.8, 3.25, -0.15], [0.8, 2.6, -0.15]], 0.075),
    pipe([[0.8, 0.55, 0.21], [0.8, 0.55, 0.45], [1.7, 0.55, 0.45], [1.7, 0.55, 0.21]], 0.07),
    pipe([[1.7, 2.3, -0.15], [1.7, 2.6, -0.15], [2.55, 2.6, -0.15], [2.55, 2.6, 0.35], [2.55, 1.25, 0.35]], 0.07),
    pipe([[2.85, 0.95, 0.35], [3.15, 0.95, 0.35], [3.15, 1.6, 0.35], [3.75, 1.6, 0.35], [3.75, 1.4, 0.35]], 0.065)
  ];
  const branch = pipe([[1.7, 2.6, -0.15], [1.7, 2.6, -0.9], [FX, 2.6, -0.9], [FX, 2.6, FZ + 0.1]], 0.06);
  flange(RX + 0.86, 2.6, 0, Math.PI / 2, 0.13);
  flange(CX, 2.83, 0, 0, 0.12);
  flange(0.8, 2.58, -0.15);
  flange(1.7, 2.28, -0.15);
  flange(3.75, 1.42, 0.35, 0, 0.1);

  /* ---------- gas particles ---------- */
  const lens = segs.map((c) => c.getLength());
  const total = lens.reduce((a, b) => a + b, 0);
  const COUNT = small ? 70 : 120;
  const BR = 24;
  const pos = new Float32Array((COUNT + BR) * 3);
  const col = new Float32Array((COUNT + BR) * 3);
  const offs = Array.from({ length: COUNT + BR }, () => Math.random());
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const c2 = document.createElement('canvas'); c2.width = c2.height = 64;
  const g = c2.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const sprite = new THREE.CanvasTexture(c2);
  halo.material.map = sprite; halo.material.needsUpdate = true;
  plant.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.2, map: sprite, vertexColors: true, transparent: true, depthWrite: false, depthTest: true })));
  const hot = new THREE.Color(0xff5a14), cool = new THREE.Color(0x8c6cff), tmp = new THREE.Vector3(), cc = new THREE.Color();
  function placeParticles(time) {
    for (let i = 0; i < COUNT + BR; i++) {
      if (i < COUNT) {
        const f = (offs[i] + time * 0.045) % 1;
        let d = f * total, k = 0;
        while (k < segs.length - 1 && d > lens[k]) { d -= lens[k]; k++; }
        segs[k].getPointAt(Math.min(d / lens[k], 1), tmp);
        cc.copy(hot).lerp(cool, Math.min(1, f * 1.4));
      } else {
        const f = (offs[i] + time * 0.12) % 1;
        branch.getPointAt(f, tmp);
        cc.copy(cool).lerp(hot, f);
      }
      pos[i * 3] = tmp.x; pos[i * 3 + 1] = tmp.y; pos[i * 3 + 2] = tmp.z;
      col[i * 3] = cc.r; col[i * 3 + 1] = cc.g; col[i * 3 + 2] = cc.b;
    }
    pGeo.attributes.position.needsUpdate = true;
    pGeo.attributes.color.needsUpdate = true;
  }
  placeParticles(0);

  /* ---------- lights ---------- */
  const hemi = new THREE.HemisphereLight(0xdcefff, 0x8a7a55, 1);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d8, 3.0);
  sun.position.set(9, 9, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 9, bottom: -8, near: 1, far: 32 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.shadow.radius = 3;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x9fd0ff, 0.8);
  rim.position.set(-6, 4, -6);
  scene.add(rim);

  /* ---------- day and night ---------- */
  let night = -1;
  function setNight(n) {
    if (Math.abs(n - night) < 0.002) return;
    night = n;
    sky.low.value.lerpColors(DAY.low, NIGHT.low, n);
    sky.high.value.lerpColors(DAY.high, NIGHT.high, n);
    scene.fog.color.copy(sky.low.value);
    scene.environmentIntensity = 0.5 * (1 - n) + 0.1 * n;
    ridges.forEach((r) => r.m.material.color.lerpColors(r.day, r.night, n));
    hemi.intensity = 0.95 * (1 - n) + 0.1 * n;
    sun.intensity = 3.0 * (1 - n) ** 1.5;
    rim.intensity = 0.5 + n * 0.5;
    halo.material.opacity = 0.5 * n;
    fire.night.value = n;
  }
  setNight(0);

  const anchors = {
    fuelwood: new THREE.Vector3(WX, 1.1, 0.4),
    hopper: new THREE.Vector3(RX, 4.6, 0),
    reactor: new THREE.Vector3(RX + 0.8, 2.0, 0.4),
    flame: new THREE.Vector3(FX, FH + 0.25, FZ),
    engine: new THREE.Vector3(EX, 1.45, 0.4)
  };

  let W = 1, H = 1;
  const v = new THREE.Vector3();
  const project = (p) => { v.copy(p).project(camera); return { x: ((v.x + 1) / 2) * W, y: ((1 - v.y) / 2) * H, off: v.z > 1 || Math.abs(v.x) > 1.05 || Math.abs(v.y) > 1.05 }; };

  let update = () => {};
  let refit = null;
  if (tourMode) {
    /* ---------- scroll tour ---------- */
    const section = el.closest('.tour');
    const stepEls = section ? [...section.querySelectorAll('.step')] : [];
    const K = [
      [[11.5, 6.0, 17], [0.2, 2.3, 0], null],
      [[-2.2, 4.2, 6.6], [-4.4, 1.2, 0.2], 'fuelwood'],
      [[0.6, 6.6, 6.2], [-2.2, 3.4, 0.2], 'hopper'],
      [[1.4, 2.4, 5.4], [-2.0, 1.9, 0.3], 'reactor'],
      [[5.2, 4.6, 4.4], [1.1, 3.5, -1.4], 'flame'],
      [[8.2, 2.8, 5.2], [4.2, 1.0, 0], 'engine'],
      [[-8.5, 7.0, 10.5], [0.2, 1.4, 0], null]
    ].map(([p, t, tag]) => ({ p: new THREE.Vector3(...p), t: new THREE.Vector3(...t), tag }));
    const tag = document.createElement('div');
    tag.className = 'tag3d';
    tag.setAttribute('aria-hidden', 'true');
    tag.innerHTML = '<i></i><span></span>';
    el.appendChild(tag);
    const pCur = new THREE.Vector3(), tCur = new THREE.Vector3(), pGoal = new THREE.Vector3(), tGoal = new THREE.Vector3();
    let first = true, mx = 0, my = 0;
    if (!reduceMotion) window.addEventListener('pointermove', (e) => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; }, { passive: true });
    const smooth = (x) => x * x * (3 - 2 * x);
    // Phones: the scene fills the screen and the plant sits above the text.
    const phone = window.matchMedia('(max-width: 760px)');
    let lastInk = null;
    function progress() {
      if (!stepEls.length) return 0;
      const mid = window.innerHeight * 0.5;
      const centers = stepEls.map((s) => { const r = s.getBoundingClientRect(); return r.top + r.height / 2; });
      if (mid <= centers[0]) return 0;
      for (let i = 0; i < centers.length - 1; i++) {
        if (mid <= centers[i + 1]) return i + (mid - centers[i]) / (centers[i + 1] - centers[i]);
      }
      return centers.length - 1;
    }
    update = (dt) => {
      const p = Math.min(progress(), K.length - 1);
      const k = Math.min(Math.floor(p), K.length - 2), f = smooth(Math.min(1, p - k));
      const full = phone.matches;
      const portrait = !full && W / H < 0.9;
      setNight(smooth(Math.max(0, Math.min(1, 1.35 - 1.5 * Math.abs(p - 4)))));
      const dark = night > 0.45;
      if (dark !== lastInk) { lastInk = dark; section.classList.toggle('is-night', dark); window.dispatchEvent(new CustomEvent('tour:night', { detail: dark })); }
      const fov = full ? 46 : 32;
      if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
      pGoal.lerpVectors(K[k].p, K[k + 1].p, f);
      tGoal.lerpVectors(K[k].t, K[k + 1].t, f);
      // close-ups sit further back so the whole part stays in view
      // narrower landscape screens pull back too, so the plant still fits beside the text
      const aspectPull = full ? 0.72 / Math.min(1, W / H) : portrait ? 1.55 : Math.max(1, 1.75 / (W / H));
      const zoom = aspectPull * (1 + (full ? 0.12 : 0.5) * (1 - Math.abs(2 * (p / (K.length - 1)) - 1) ** 6));
      pGoal.sub(tGoal).multiplyScalar(zoom).add(tGoal);
      if (first || reduceMotion) { pCur.copy(pGoal); tCur.copy(tGoal); first = false; }
      const e = 1 - Math.pow(0.0015, dt);
      pCur.lerp(pGoal, e); tCur.lerp(tGoal, e);
      camera.position.copy(pCur);
      camera.position.x += mx * 0.6; camera.position.y -= my * 0.3;
      camera.lookAt(tCur);
      // keep the subject clear of the text: right of centre on wide screens, upper half on phones
      if (full) camera.setViewOffset(W, H, 0, H * 0.16, W, H);
      else if (portrait) camera.setViewOffset(W, H, 0, H * 0.2, W, H);
      else camera.setViewOffset(W, H, -W * 0.25, 0, W, H);  // plant centred in the right half, clear of the text column
      const near = Math.round(p);
      const key = Math.abs(p - near) < 0.32 ? K[near].tag : null;
      if (key) {
        const s = project(anchors[key]);
        tag.querySelector('span').textContent = PARTS[key].title;
        const flip = s.x + tag.offsetWidth > W - 12;   // no room on the right: label goes left of its dot
        tag.classList.toggle('is-flipped', flip);
        tag.style.transform = `translate(${flip ? s.x + 7 - tag.offsetWidth : s.x - 7}px, ${s.y - 16}px)`;
        tag.classList.toggle('is-on', !s.off);
      } else tag.classList.remove('is-on');
    };
  } else {
    /* ---------- free orbit with hotspots ---------- */
    camera.position.set(7, 5, 10);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.6, -0.2);
    Object.assign(controls, { enableZoom: false, enablePan: false, enableDamping: true, dampingFactor: 0.06, minPolarAngle: 0.7, maxPolarAngle: 1.42, minAzimuthAngle: -0.55, maxAzimuthAngle: 0.95, autoRotate: !reduceMotion, autoRotateSpeed: 0.45 });   // swings across the open side of the yard; trees close in behind
    renderer.domElement.style.touchAction = 'pan-y';
    let idle;
    controls.addEventListener('start', () => { controls.autoRotate = false; clearTimeout(idle); });
    controls.addEventListener('end', () => { if (!reduceMotion) idle = setTimeout(() => (controls.autoRotate = true), 6000); });
    const card = document.createElement('div');
    card.className = 'hotcard';
    card.setAttribute('aria-live', 'polite');
    card.innerHTML = '<button type="button" aria-label="Close">×</button><h3></h3><p></p>';
    el.appendChild(card);
    const spots = Object.keys(anchors).map((key) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'hotspot';
      b.setAttribute('aria-expanded', 'false');
      b.setAttribute('aria-label', PARTS[key].title);
      b.innerHTML = '<i></i><span>' + PARTS[key].title + '</span>';
      b.addEventListener('click', () => {
        const open = b.getAttribute('aria-expanded') === 'true';
        spots.forEach((s) => s.b.setAttribute('aria-expanded', 'false'));
        if (open) { card.classList.remove('is-open'); return; }
        b.setAttribute('aria-expanded', 'true');
        card.querySelector('h3').textContent = PARTS[key].title;
        card.querySelector('p').textContent = PARTS[key].text;
        card.classList.add('is-open');
        controls.autoRotate = false; clearTimeout(idle);
      });
      el.appendChild(b);
      return { key, b };
    });
    card.querySelector('button').addEventListener('click', () => {
      card.classList.remove('is-open');
      spots.forEach((s) => s.b.setAttribute('aria-expanded', 'false'));
      if (!reduceMotion) controls.autoRotate = true;
    });
    let fitted = false;
    refit = () => { fitted = false; };
    update = () => {
      if (!fitted) {
        const vt = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const dist = Math.max(6.4 / (vt * camera.aspect), 3.2 / vt);
        camera.position.sub(controls.target).setLength(dist).add(controls.target);
        fitted = true;
      }
      const az = controls.getAzimuthalAngle();
      if (az > 0.93) controls.autoRotateSpeed = 0.45; else if (az < -0.53) controls.autoRotateSpeed = -0.45;
      controls.update();
      spots.forEach(({ key, b }) => {
        const s = project(anchors[key]);
        b.classList.toggle('is-hidden', s.off);
        b.style.transform = `translate(${s.x - 7}px, ${s.y - 7}px)`;
      });
    };
  }

  /* ---------- size + loop ---------- */
  function resize() {
    const r = el.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    if (refit) refit();
  }
  new ResizeObserver(resize).observe(el);
  resize();

  const clock = new THREE.Clock();
  let visible = true, raf = 0, t = 0, drawn = 0, slow = 0;
  function frame() {
    raf = 0;
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!reduceMotion) {
      t += dt;
      placeParticles(t);
      const flick = 0.85 + Math.sin(t * 9) * 0.08 + Math.sin(t * 23) * 0.05;
      M.glow.emissiveIntensity = 2.4 * flick;
      fireLight.intensity = 3.5 * flick;
      flameLight.intensity = (3 + 60 * night) * flick;
      fire.t.value = t;
    }
    update(dt);
    const far = camera.position.length(); scene.fog.near = far + 4; scene.fog.far = far + 62;
    flame.rotation.y = Math.atan2(camera.position.x - FX, camera.position.z - FZ);
    renderer.render(scene, camera);
    // Nothing that casts a shadow moves, so draw the shadows once.
    if (++drawn === 4) renderer.shadowMap.autoUpdate = false;
    // Slow phone or laptop: lower the resolution rather than drop frames.
    slow += dt;
    if (drawn % 45 === 0) {
      const pr = renderer.getPixelRatio();
      if (drawn > 60 && slow / 45 > 0.034 && pr > 0.8) { renderer.setPixelRatio(Math.max(0.75, pr * 0.78)); resize(); }
      slow = 0;
    }
    raf = requestAnimationFrame(frame);
  }
  new IntersectionObserver((en) => {
    visible = en[0].isIntersecting;
    if (visible && !raf) { clock.getDelta(); raf = requestAnimationFrame(frame); }
  }).observe(el);
  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden;
    if (visible && !raf) { clock.getDelta(); raf = requestAnimationFrame(frame); }
  });
  el.classList.add('is-3d');
  raf = requestAnimationFrame(frame);
}

document.querySelectorAll('[data-plant3d]').forEach((el) => {
  if (el.hasAttribute('data-lazy') && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io.disconnect(); mount(el); } }, { rootMargin: '400px' });
    io.observe(el);
  } else mount(el);
});
