// 3Dキャラ（モック用）。three.js で組み立て、状態に合わせて動かす。
// 使い方: 画面に <div class="cs" data-chara="idle|wave|work|rest" data-play="joy|cheer|wave"> を置くと、
// render() のあとの Chara.sync() でそこに1枚のcanvasを移して動かす。
import * as THREE from './vendor/three.module.min.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
const cv = renderer.domElement;
cv.setAttribute('aria-hidden', 'true');

const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
scene.add(new THREE.HemisphereLight(0xffffff, 0xe4e0ee, 2.1));
const key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(3, 5, 6); scene.add(key);
const fill = new THREE.DirectionalLight(0xdfe8ff, 0.6); fill.position.set(-5, 1, 3); scene.add(fill);
const rim = new THREE.DirectionalLight(0xffffff, 0.9); rim.position.set(0, 4, -6); scene.add(rim);

// 材質
const skin = new THREE.MeshPhysicalMaterial({ color: 0xf8f7fb, roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.5 });
const ink = new THREE.MeshStandardMaterial({ color: 0x16151a, roughness: 0.55 });
const cloth = new THREE.MeshPhysicalMaterial({ color: 0xedecf0, roughness: 0.95, sheen: 0.7, sheenColor: 0xffffff, sheenRoughness: 0.8 });
const rib = new THREE.MeshPhysicalMaterial({ color: 0xe0dee4, roughness: 1, sheen: 0.5, sheenColor: 0xffffff });
const pants = new THREE.MeshStandardMaterial({ color: 0x26252b, roughness: 0.9 });
const shoe = new THREE.MeshStandardMaterial({ color: 0xc9c8cf, roughness: 0.7 });
const sole = new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.6 });
const metal = new THREE.MeshStandardMaterial({ color: 0x9a9aa2, roughness: 0.3, metalness: 0.8 });
const mesh = (g, m, p, parent) => { const o = new THREE.Mesh(g, m); if (p) o.position.set(...p); (parent || model).add(o); return o; };

const root = new THREE.Group(); scene.add(root);      // 足元が原点
const model = new THREE.Group(); model.position.y = 1.9; root.add(model);

// 胴（パーカー）
const torso = new THREE.Group(); torso.scale.z = 0.85; model.add(torso);
const prof = [[0, -1.36], [0.52, -1.36], [0.62, -1.28], [0.66, -1.08], [0.63, -0.84], [0.55, -0.64], [0.42, -0.5], [0.28, -0.42], [0, -0.4]].map(([x, y]) => new THREE.Vector2(x, y));
mesh(new THREE.LatheGeometry(prof, 48), cloth, null, torso);
const band = mesh(new THREE.TorusGeometry(0.56, 0.08, 16, 48), rib, [0, -1.3, 0], torso); band.rotation.x = Math.PI / 2;
const hood = mesh(new THREE.TorusGeometry(0.36, 0.14, 20, 48), cloth, [0, -0.44, -0.04], torso); hood.rotation.x = Math.PI / 2 - 0.3;
const pocket = mesh(new THREE.BoxGeometry(0.58, 0.28, 0.06), cloth, [0, -1.02, 0.62], torso); pocket.rotation.x = -0.12;
for (const s of [-1, 1]) {
  const str = mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.3, 8), sole, [s * 0.1, -0.64, 0.56], torso); str.rotation.x = -0.25;
  mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.05, 8), metal, [s * 0.1, -0.8, 0.6], torso);
}
mesh(new THREE.BoxGeometry(0.12, 0.035, 0.02), ink, [0.27, -0.74, 0.54], torso);
mesh(new THREE.SphereGeometry(1, 32, 16), pants, [0, -1.38, 0]).scale.set(0.5, 0.2, 0.42);

// 腕（肩で回す）
function arm(s) {
  const g = new THREE.Group(); g.position.set(s * 0.52, -0.56, 0); model.add(g);
  mesh(new THREE.CapsuleGeometry(0.16, 0.46, 8, 16), cloth, [0, -0.33, 0], g);
  mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.09, 24), rib, [0, -0.62, 0], g);
  mesh(new THREE.SphereGeometry(0.21, 24, 16), skin, [0, -0.78, 0], g);
  return g;
}
const armL = arm(-1), armR = arm(1);

// 脚（腰で回す）
function leg(s) {
  const g = new THREE.Group(); g.position.set(s * 0.21, -1.36, 0); model.add(g);
  mesh(new THREE.CapsuleGeometry(0.18, 0.18, 8, 16), pants, [0, -0.2, 0], g);
  mesh(new THREE.SphereGeometry(1, 24, 12), shoe, [0, -0.42, 0.07], g).scale.set(0.2, 0.12, 0.3);
  mesh(new THREE.SphereGeometry(1, 24, 12), sole, [0, -0.48, 0.07], g).scale.set(0.21, 0.06, 0.31);
  return g;
}
const legL = leg(-1), legR = leg(1);

// 頭（首で回す）
const headG = new THREE.Group(); headG.position.y = -0.38; model.add(headG);
const head = mesh(new THREE.SphereGeometry(1, 48, 32), skin, [0, 0.9, 0], headG); head.scale.set(1.04, 0.92, 0.94);
const Z = new THREE.Vector3(0, 0, 1);
function onFace(o, x, y) { const d = new THREE.Vector3(x, y, 1).normalize(); o.position.copy(d.multiplyScalar(0.985)); o.quaternion.setFromUnitVectors(Z, d.normalize()); head.add(o); return o; }
const eyes = [-1, 1].map((s) => { const e = onFace(new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.15, 6, 16), ink), s * 0.42, -0.08); e.scale.set(0.95, 1, 0.25); return e; });
const happy = [-1, 1].map((s) => { const e = onFace(new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 8, 24, Math.PI), ink), s * 0.42, -0.08); e.visible = false; return e; });
const smile = onFace(new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.032, 8, 24, Math.PI), ink), 0, -0.2); smile.rotateZ(Math.PI);

// 小道具: ノートパソコン（作業中）
const laptop = new THREE.Group(); laptop.position.set(0, 0.55, 0.95); root.add(laptop);
const alu = new THREE.MeshStandardMaterial({ color: 0xd4d7df, roughness: 0.35, metalness: 0.6 });
mesh(new THREE.BoxGeometry(0.95, 0.05, 0.6), alu, null, laptop);
const lid = mesh(new THREE.BoxGeometry(0.95, 0.5, 0.04), alu, [0, 0.25, -0.3], laptop); lid.rotation.x = -0.25;
const scr = mesh(new THREE.PlaneGeometry(0.85, 0.52), new THREE.MeshBasicMaterial({ color: 0xcfe3ff }), [0, 0, -0.025], lid); scr.rotation.y = Math.PI;
laptop.visible = false;

// 床の影
const sh = document.createElement('canvas'); sh.width = sh.height = 128;
const sx = sh.getContext('2d'); const gr = sx.createRadialGradient(64, 64, 0, 64, 64, 64);
gr.addColorStop(0, 'rgba(40,40,70,.28)'); gr.addColorStop(1, 'rgba(40,40,70,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.01; scene.add(shadow);

// 動き
let mode = 'idle', act = null, slot = null, gaze = { x: 0, y: 0, tx: 0, ty: 0 }, blinkAt = 2, raf = 0;
const clock = new THREE.Clock();
const ease = (p) => 1 - Math.pow(1 - p, 3);
const bell = (p) => Math.sin(Math.PI * Math.min(1, Math.max(0, p)));
const ACT = {
  // 跳ねて喜ぶ
  joy: { dur: 0.9, f(p, P) {
    if (p < 0.18) P.sq *= 1 - 0.14 * bell(p / 0.36);
    else if (p < 0.75) { const q = (p - 0.18) / 0.57; P.y += 0.6 * Math.sin(Math.PI * q); P.sq *= 1.05; }
    else P.sq *= 1 - 0.1 * bell((p - 0.75) / 0.25);
    const up = bell(p); P.aL[1] = mix(P.aL[1], -2.5, up); P.aR[1] = mix(P.aR[1], 2.5, up); P.lL -= 0.4 * up; P.lR -= 0.2 * up; P.happy = 1;
  } },
  // 2回跳ねて1回転
  cheer: { dur: 1.6, f(p, P) { ACT.joy.f((p * 2) % 1, P); if (p > 0.5) P.ry += Math.PI * 2 * ease((p - 0.5) * 2); } },
  // うなずく
  nod: { dur: 0.6, f(p, P) { P.hx += 0.28 * Math.sin(p * Math.PI * 4) * (1 - p); P.happy = p < 0.8 ? 1 : 0; } },
  // つつかれて、ぷるん
  poke: { dur: 0.7, f(p, P) { const w = Math.sin(p * Math.PI * 5) * (1 - p); P.sq *= 1 - 0.08 * w; P.rz += 0.12 * w; P.happy = 1; } },
  // 手を振る（一度だけ）
  wave: { dur: 1.6, f(p, P) { const e = p < 0.15 ? p / 0.15 : p > 0.8 ? (1 - p) / 0.2 : 1; P.aR = [mix(P.aR[0], -0.35, e), mix(P.aR[1], 2.0 + 0.35 * Math.sin(p * 22), e)]; P.hz += 0.1 * e; } }
};
const mix = (a, b, t) => a + (b - a) * t;

function pose(t) {
  const b = Math.sin(t * 2.2), amp = reduce ? 0.3 : 1;
  const P = { y: 0, sq: 1 + 0.014 * b * amp, ry: 0.1 * Math.sin(t * 0.6) * amp, rz: 0, hx: 0, hy: 0, hz: 0.06 * Math.sin(t * 0.9) * amp,
    aL: [0, -0.32 - 0.04 * b], aR: [0, 0.32 + 0.04 * b], lL: 0, lR: 0, eyes: 1, happy: 0, laptop: 0 };
  P.hy += gaze.x * 0.4; P.hx -= gaze.y * 0.2; P.ry += gaze.x * 0.15;
  if (mode === 'wave') { P.aR = [-0.35, 2.0 + 0.35 * Math.sin(t * 9)]; P.hz += 0.1; }
  if (mode === 'work') {
    const k = Math.sin(t * 14) * amp; P.hx = 0.32 + 0.03 * Math.sin(t * 7); P.hy = 0.1 * Math.sin(t * 0.7); P.ry = 0;
    P.aL = [-1.05 + 0.12 * k, -0.22]; P.aR = [-1.05 - 0.12 * k, 0.22]; P.laptop = 1;
  }
  if (mode === 'rest') { P.eyes = 0.1; P.hz = 0.2; P.sq = 1 + 0.025 * Math.sin(t * 1.2); P.hy = 0; P.hx = 0.05; }
  if (mode !== 'rest' && t > blinkAt) { P.eyes = 0.1; if (t > blinkAt + 0.13) blinkAt = t + 2 + Math.random() * 3; }
  if (act) { const p = (t - act.t0) / ACT[act.n].dur; if (p >= 1) act = null; else ACT[act.n].f(p, P); }
  return P;
}

function apply(P) {
  const s = P.sq;
  root.position.y = P.y; root.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s));
  root.rotation.set(0, P.ry, P.rz);
  headG.rotation.set(P.hx, P.hy, P.hz);
  armL.rotation.set(P.aL[0], 0, P.aL[1]); armR.rotation.set(P.aR[0], 0, P.aR[1]);
  legL.rotation.x = P.lL; legR.rotation.x = P.lR;
  eyes.forEach((e) => { e.visible = !P.happy; e.scale.y = P.eyes; });
  happy.forEach((e) => { e.visible = !!P.happy; });
  laptop.visible = P.laptop > 0;
  const k = 1 - Math.min(0.5, P.y); shadow.scale.set(k, k, 1); shadow.material.opacity = k;
}

function size() {
  if (!slot) return;
  const w = slot.clientWidth, h = slot.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); cam.aspect = w / h;
  const fh = 4.3, fw = 2.9, t = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
  const d = Math.max(fh / 2 / t, fw / 2 / (t * cam.aspect));
  cam.position.set(0, 1.75, d); cam.lookAt(0, 1.75, 0); cam.updateProjectionMatrix();
}
const ro = new ResizeObserver(size);

function loop() {
  raf = requestAnimationFrame(loop);
  if (!slot || !slot.isConnected || document.hidden) return;
  gaze.x += (gaze.tx - gaze.x) * 0.08; gaze.y += (gaze.ty - gaze.y) * 0.08;
  apply(pose(clock.getElapsedTime())); renderer.render(scene, cam);
}

addEventListener('pointermove', (e) => {
  if (!slot) return; const r = slot.getBoundingClientRect();
  gaze.tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 300));
  gaze.ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.3)) / 400));
});
cv.addEventListener('pointerdown', () => { play('poke'); slot && slot.dispatchEvent(new CustomEvent('chara-tap', { bubbles: true })); });

function play(n) { if (ACT[n]) act = { n, t0: clock.getElapsedTime() }; }
let lastKey = '';
function attach(s) {
  if (s !== slot) { if (slot) ro.unobserve(slot); slot = s; s.appendChild(cv); s.classList.add('live'); ro.observe(s); size(); }
  mode = s.dataset.chara || 'idle';
}
// render() のたびに呼ぶ。画面の .cs に canvas を移し、画面が変わったときだけ data-play を再生
function sync(key) {
  const s = document.querySelector('#ov .cs, #v .cs');
  if (!s) { slot = null; return; }
  attach(s);
  if (key !== lastKey && s.dataset.play) play(s.dataset.play);
  lastKey = key;
}
// 画面の上に一瞬だけ出して喜ぶ
function celebrate(text) {
  const d = document.createElement('div');
  d.className = 'cel'; d.innerHTML = '<div class="cs"></div><p></p>'; d.querySelector('p').textContent = text || '';
  document.getElementById('app').appendChild(d); attach(d.querySelector('.cs')); play('cheer');
  setTimeout(() => d.classList.add('out'), 1500);
  setTimeout(() => { d.remove(); slot = null; sync(lastKey); }, 1800);
}
window.Chara = { sync, play, celebrate };
loop();
window.dispatchEvent(new Event('chara-ready'));
