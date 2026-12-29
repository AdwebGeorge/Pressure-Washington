import * as T from "three";
import { fuse } from "./fuse";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// The crew member who does the washing, with his machine and hose. Everything is drawn in code: no model files.
// He is built in metres at real height, faces +z, and his left is +x. Arms and legs are posed every frame from
// where his hands and feet need to be, so he can walk between shots and point the wand at any surface.

type Ring = [y: number, rx: number, rz: number, cx?: number, cz?: number];
type Tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) => T.Texture;

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const DOWN = V(0, -1, 0);
const FORE = V(0, 0, 1);
const UP = V(0, 1, 0);
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const near = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)); // shortest way round

// A smooth skin through a stack of rounded-square rings.
function rings(stack: Ring[], n: number) {
  const pts = stack.map((r) => [r[0], r[1], r[2], r[3] ?? 0, r[4] ?? 0]);
  const out: number[][] = [];
  const steps = 5;
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b, c, d] = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]];
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      out.push(b.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)));
    }
  }
  out.push(pts[pts.length - 1]);
  const at = (row: number[], angle: number, grow = 0) => {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const e = 2 / n;
    return V(
      row[3] + Math.sign(c) * Math.abs(c) ** e * (Math.max(0, row[1]) + grow),
      row[0],
      row[4] + Math.sign(s) * Math.abs(s) ** e * (Math.max(0, row[2]) + grow),
    );
  };
  return { out, at };
}

function loft(stack: Ring[], { n = 2.2, seg = 28, fold = 0 } = {}) {
  const { out, at } = rings(stack, n);
  const pos: number[] = [];
  const idx: number[] = [];
  for (const row of out)
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      // Shallow diagonal creases, so cloth doesn't look like plastic.
      const f = fold && fold * (Math.sin(row[0] * 46 + Math.sin(a * 2 + 1) * 2.4) * 0.6 + Math.sin(row[0] * 27 - a * 3) * 0.5);
      pos.push(...at(row, a, f).toArray());
    }
  for (let r = 0; r < out.length - 1; r++)
    for (let i = 0; i < seg; i++) {
      const a = r * seg + i;
      const b = r * seg + ((i + 1) % seg);
      idx.push(a, a + seg, b, b, a + seg, b + seg);
    }
  for (const [r, flip] of [[0, false], [out.length - 1, true]] as [number, boolean][]) {
    const c = pos.length / 3;
    pos.push(out[r][3], out[r][0], out[r][4]);
    for (let i = 0; i < seg; i++) {
      const a = r * seg + i;
      const b = r * seg + ((i + 1) % seg);
      idx.push(...(flip ? [c, b, a] : [c, a, b]));
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// A limb hangs from its joint at the origin down -y, with rounded ends.
const limb = (len: number, r0: number, r1: number, r2: number, fold = 0) =>
  loft([[-len - r2 * 0.95, 0.002, 0.002], [-len - r2 * 0.7, r2 * 0.72, r2 * 0.72], [-len, r2, r2], [-len * 0.55, r1, r1], [0, r0, r0], [r0 * 0.7, r0 * 0.72, r0 * 0.72], [r0 * 0.95, 0.002, 0.002]], { n: 2, seg: 20, fold });

const TORSO: Ring[] = [[-0.045, 0.178, 0.13], [-0.03, 0.182, 0.134], [0.06, 0.168, 0.124, 0, 0.004], [0.2, 0.171, 0.122, 0, 0.004], [0.36, 0.193, 0.131, 0, -0.002], [0.44, 0.203, 0.124, 0, -0.008], [0.495, 0.188, 0.104, 0, -0.012], [0.535, 0.125, 0.082, 0, -0.012], [0.562, 0.072, 0.066, 0, -0.006]];
const HIP = 0.93;
const THIGH = 0.43;
const SHIN = 0.41;
const ANKLE = 0.095;
const ARM = 0.29;
const FORE_ARM = 0.265;
const WAND = 1.3;

export function createWorker(tex: Tex, face: string) {
  const root = new T.Group();
  const mat = (color: number, roughness = 0.85, o: T.MeshStandardMaterialParameters = {}) => new T.MeshStandardMaterial({ color, roughness, ...o });
  const cloth = mat(0x1c3563, 0.9);
  const trousers = mat(0x39424f, 0.92);
  const skin = mat(0xb87a55, 0.6);
  const hair = mat(0x2a1c14, 0.95);
  const rubber = mat(0x191c22, 0.45);
  const sole = mat(0x8a7a5c, 0.8);
  const glove = mat(0x23262c, 0.75);
  const steel = mat(0xb9bec6, 0.28, { metalness: 0.85 });
  const black = mat(0x1a1c20, 0.55);
  const red = mat(0xb22234, 0.4);
  const white = mat(0xf4f3ee, 0.5);

  const add = (parent: T.Object3D, geo: T.BufferGeometry, m: T.Material, x = 0, y = 0, z = 0) => {
    const o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    parent.add(o);
    return o;
  };
  const tube = (pts: [number, number, number][], r: number, seg = 40) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => V(...p)), false, "centripetal"), seg, r, 8);

  // ---------- Body ----------
  const body = new T.Group(); // turns and leans from the hips
  const hips = new T.Group();
  root.add(body, hips);
  add(body, loft(TORSO, { n: 2.5, seg: 40, fold: 0.0028 }), cloth);
  add(hips, loft([[-0.14, 0.1, 0.08], [-0.11, 0.16, 0.112], [-0.04, 0.168, 0.12], [-0.005, 0.158, 0.112], [0.005, 0.09, 0.07]], { n: 2.5 }), trousers);
  // Collar
  const collar = add(body, new T.TorusGeometry(0.064, 0.009, 8, 28), cloth, 0, 0.562, -0.004);
  collar.rotation.x = Math.PI / 2 - 0.18;

  // The company name across his back.
  {
    const { out, at } = rings(TORSO, 2.5);
    const rows = out.filter((r) => r[0] > 0.17 && r[0] < 0.47);
    const pos: number[] = [];
    const uv: number[] = [];
    const idx: number[] = [];
    const cols = 24;
    rows.forEach((row, r) => {
      for (let c = 0; c <= cols; c++) {
        const a = -Math.PI / 2 - (c / cols - 0.5) * 2;
        pos.push(...at(row, a, 0.0065).toArray());
        uv.push(c / cols, (row[0] - rows[0][0]) / (rows[rows.length - 1][0] - rows[0][0]));
        if (r && c) {
          const q = r * (cols + 1) + c;
          idx.push(q - cols - 2, q - cols - 1, q - 1, q - 1, q - cols - 1, q);
        }
      }
    });
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const map = tex(1024, 768, (c, w) => {
      c.fillStyle = "#fff";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = `400 150px ${face}, Georgia, serif`;
      c.fillText("Pressure", w / 2, 250, 800);
      c.fillText("Washington", w / 2, 420, 800);
      c.fillStyle = "#e04a5a";
      c.fillRect(w / 2 - 330, 530, 660, 20);
    });
    const print = add(body, g, new T.MeshStandardMaterial({ map, transparent: true, roughness: 0.8, side: T.DoubleSide, depthWrite: false }));
    print.castShadow = false;
  }

  // ---------- Head ----------
  const head = new T.Group();
  head.position.set(0, 0.565, 0);
  body.add(head);
  add(head, loft([[-0.05, 0.062, 0.062], [0.03, 0.055, 0.056], [0.09, 0.056, 0.06]], { n: 2 }), skin);
  add(head, loft([[0.036, 0.018, 0.018, 0, 0.066], [0.042, 0.042, 0.036, 0, 0.052], [0.072, 0.064, 0.076, 0, 0.02], [0.12, 0.074, 0.092, 0, 0.008], [0.17, 0.079, 0.099], [0.215, 0.077, 0.098, 0, -0.004], [0.255, 0.05, 0.065, 0, -0.006], [0.268, 0.004, 0.004, 0, -0.006]], { n: 2.2 }), skin);
  add(head, loft([[0.075, 0.05, 0.03, 0, -0.045], [0.1, 0.072, 0.055, 0, -0.04], [0.15, 0.082, 0.075, 0, -0.03], [0.2, 0.082, 0.08, 0, -0.026], [0.22, 0.05, 0.05, 0, -0.026]], { n: 2.2 }), hair);
  const nose = add(head, new T.SphereGeometry(0.0135, 16, 12), skin, 0, 0.137, 0.103);
  nose.scale.set(0.8, 1.5, 1);
  const mouth = add(head, new T.CapsuleGeometry(0.0035, 0.032, 4, 8), mat(0x94573f, 0.7), 0, 0.094, 0.0945);
  mouth.rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) {
    const ear = add(head, new T.SphereGeometry(0.02, 14, 10), skin, s * 0.082, 0.142, -0.002);
    ear.scale.set(0.45, 1.25, 0.85);
    const lens = add(head, new T.SphereGeometry(0.035, 18, 12), mat(0x20303f, 0.12, { metalness: 0.3 }), s * 0.034, 0.165, 0.088);
    lens.scale.set(1, 0.66, 0.5);
    lens.rotation.y = s * 0.3;
    const arm = add(head, new T.CylinderGeometry(0.0035, 0.0035, 0.1, 6), black, s * 0.078, 0.168, 0.036);
    arm.rotation.x = Math.PI / 2;
  }
  // Cap
  add(head, loft([[0.183, 0.0885, 0.1095, 0, -0.004], [0.205, 0.0895, 0.11, 0, -0.004], [0.245, 0.084, 0.102, 0, -0.006], [0.28, 0.06, 0.074, 0, -0.008], [0.297, 0.004, 0.004, 0, -0.008]], { n: 2.1, seg: 32 }), cloth);
  add(head, new T.SphereGeometry(0.008, 10, 8), red, 0, 0.297, -0.008);
  const peak = new T.Shape();
  peak.moveTo(-0.076, 0);
  peak.bezierCurveTo(-0.08, 0.075, -0.04, 0.1, 0, 0.1);
  peak.bezierCurveTo(0.04, 0.1, 0.08, 0.075, 0.076, 0);
  peak.quadraticCurveTo(0, 0.045, -0.076, 0);
  const brim = add(head, new T.ExtrudeGeometry(peak, { depth: 0.004, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 2, curveSegments: 16 }), cloth, 0, 0.187, 0.066);
  brim.rotation.x = Math.PI / 2 + 0.16;

  // ---------- Arms and legs ----------
  const arms = [1, -1].map((side) => ({
    side,
    upper: add(root, limb(ARM, 0.05, 0.043, 0.038), skin),
    sleeve: add(root, loft([[-0.19, 0.062, 0.062], [-0.185, 0.066, 0.066], [-0.1, 0.063, 0.063], [0, 0.064, 0.066], [0.036, 0.05, 0.054], [0.055, 0.004, 0.004]], { n: 2, fold: 0.0022 }), cloth),
    lower: add(root, limb(FORE_ARM, 0.04, 0.041, 0.028), skin),
    cuff: add(root, loft([[-FORE_ARM - 0.035, 0.02, 0.02], [-FORE_ARM - 0.02, 0.033, 0.033], [-FORE_ARM + 0.03, 0.034, 0.034], [-FORE_ARM + 0.085, 0.041, 0.041], [-FORE_ARM + 0.09, 0.036, 0.036]], { n: 2, seg: 18 }), glove),
    hand: (() => {
      const h = new T.Group();
      add(h, loft([[-0.075, 0.034, 0.03], [-0.05, 0.036, 0.032], [0, 0.041, 0.036], [0.035, 0.036, 0.032], [0.05, 0.01, 0.01]], { n: 2.6, seg: 18 }), glove);
      for (let i = 0; i < 4; i++) {
        const f = add(h, new T.TorusGeometry(0.027, 0.0115, 8, 14, Math.PI * 1.35), glove, side * -0.012, 0.026, -0.033 + i * 0.022);
        f.rotation.z = side > 0 ? 1.3 : 0.5;
      }
      root.add(h);
      return h;
    })(),
  }));
  const legs = [1, -1].map((side) => {
    const foot = new T.Group();
    root.add(foot);
    // Rubber boot: the toe is lofted along its length, then laid flat.
    const toe = add(foot, loft([[-0.085, 0.02, 0.03, 0, 0.01], [-0.075, 0.042, 0.05, 0, 0], [0, 0.05, 0.06], [0.09, 0.053, 0.044, 0, 0.016], [0.16, 0.05, 0.034, 0, 0.026], [0.198, 0.03, 0.022, 0, 0.034], [0.206, 0.004, 0.006, 0, 0.036]], { n: 2.5 }), rubber, 0, -0.03, 0);
    toe.rotation.x = Math.PI / 2;
    const s = add(foot, loft([[-0.09, 0.02, 0.012], [-0.07, 0.046, 0.013], [0, 0.05, 0.013], [0.1, 0.058, 0.013], [0.17, 0.052, 0.013], [0.21, 0.018, 0.012]], { n: 4 }), sole, 0, -0.082, 0);
    s.rotation.x = Math.PI / 2;
    return {
      side,
      foot,
      upper: add(root, limb(THIGH, 0.094, 0.08, 0.06, 0.003), trousers),
      lower: add(root, limb(SHIN * 0.72, 0.061, 0.06, 0.054, 0.0025), trousers),
      boot: add(root, loft([[-SHIN - 0.01, 0.05, 0.056], [-SHIN + 0.06, 0.05, 0.054], [-0.2, 0.064, 0.066], [-0.15, 0.067, 0.069], [-0.144, 0.062, 0.064]], { n: 2 }), rubber),
      yaw: 0,
      step: 1,
      from: 0,
    };
  });

  // ---------- Wand: trigger gun at the origin, lance along +z ----------
  const wand = new T.Group();
  root.add(wand);
  const bar = (len: number, r: number, m: T.Material, z: number) => {
    const o = add(wand, new T.CylinderGeometry(r, r, len, 12), m, 0, 0, z);
    o.rotation.x = Math.PI / 2;
    return o;
  };
  add(wand, new RoundedBoxGeometry(0.045, 0.06, 0.22, 3, 0.014), black, 0, 0.012, 0.05);
  const grip = add(wand, new RoundedBoxGeometry(0.036, 0.13, 0.046, 3, 0.014), black, 0, -0.06, -0.02);
  grip.rotation.x = 0.35;
  add(wand, new T.TorusGeometry(0.034, 0.006, 6, 16), black, 0, -0.045, 0.045).rotation.y = Math.PI / 2;
  bar(0.26, 0.019, black, 0.36);
  bar(WAND - 0.2, 0.0095, steel, 0.68);
  bar(0.05, 0.016, red, WAND - 0.02);
  const tip = V(0, 0, WAND + 0.01);

  // ---------- Machine: a wheeled petrol pressure washer ----------
  const machine = new T.Group();
  add(machine, new RoundedBoxGeometry(0.44, 0.05, 0.6, 3, 0.02), black, 0, 0.2, 0);
  add(machine, new RoundedBoxGeometry(0.36, 0.25, 0.36, 5, 0.05), red, 0, 0.37, 0.05);
  add(machine, new RoundedBoxGeometry(0.3, 0.11, 0.3, 5, 0.045), white, 0, 0.55, 0.05);
  add(machine, new T.CylinderGeometry(0.035, 0.035, 0.03, 18), black, 0.06, 0.62, 0.05);
  add(machine, new T.CylinderGeometry(0.115, 0.115, 0.05, 28), black, 0, 0.38, 0.25).rotation.x = Math.PI / 2;
  add(machine, new T.CylinderGeometry(0.045, 0.045, 0.06, 18), steel, 0, 0.38, 0.27).rotation.x = Math.PI / 2;
  add(machine, new RoundedBoxGeometry(0.13, 0.12, 0.2, 3, 0.02), steel, 0.2, 0.29, -0.14);
  add(machine, new T.CylinderGeometry(0.045, 0.045, 0.22, 16), steel, -0.21, 0.42, 0.02).rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) {
    const tyre = add(machine, new T.TorusGeometry(0.12, 0.042, 12, 30), rubber, s * 0.28, 0.16, -0.16);
    tyre.rotation.y = Math.PI / 2;
    const hub = add(machine, new T.CylinderGeometry(0.085, 0.085, 0.05, 20), white, s * 0.28, 0.16, -0.16);
    hub.rotation.z = Math.PI / 2;
    add(machine, new T.CylinderGeometry(0.02, 0.026, 0.16, 10), black, s * 0.17, 0.09, 0.24);
  }
  add(machine, tube([[-0.2, 0.2, -0.26], [-0.21, 0.6, -0.33], [-0.21, 0.9, -0.42], [-0.17, 0.98, -0.45], [0, 0.985, -0.455], [0.17, 0.98, -0.45], [0.21, 0.9, -0.42], [0.21, 0.6, -0.33], [0.2, 0.2, -0.26]], 0.017, 70), black);
  for (let i = 0; i < 4; i++) add(machine, new T.TorusGeometry(0.13 + (i % 2) * 0.012, 0.014, 8, 30), black, 0, 0.72, -0.4 - i * 0.022).rotation.x = -0.24;
  const outlet = V(0.24, 0.3, -0.16);

  // Hose: machine to ground to the back of the gun. Its shape is rewritten in place as he moves.
  const HS = 48;
  const HR = 7;
  const hoseGeo = new T.BufferGeometry();
  const hp = new Float32Array((HS + 1) * HR * 3);
  const hn = new Float32Array((HS + 1) * HR * 3);
  hoseGeo.setAttribute("position", new T.BufferAttribute(hp, 3));
  hoseGeo.setAttribute("normal", new T.BufferAttribute(hn, 3));
  const hi: number[] = [];
  for (let i = 0; i < HS; i++)
    for (let j = 0; j < HR; j++) {
      const a = i * HR + j;
      const b = i * HR + ((j + 1) % HR);
      hi.push(a, b, a + HR, b, b + HR, a + HR);
    }
  hoseGeo.setIndex(hi);
  const hose = add(root, hoseGeo, mat(0x23262b, 0.5));
  hose.frustumCulled = false;
  root.add(machine);
  const curve = new T.CatmullRomCurve3([V(), V(), V(), V(), V(), V()], false, "centripetal");
  const [c0, tan, nor, bin] = [V(), V(), V(), V()];
  function bendHose() {
    const p = curve.points;
    machine.updateMatrix();
    p[0].copy(outlet).applyMatrix4(machine.matrix);
    p[5].set(0, -0.12, -0.05).applyQuaternion(wand.quaternion).add(wand.position);
    p[1].copy(p[0]).add(c0.set(0.18, -0.2, 0.02));
    p[1].y = 0.05;
    p[4].copy(p[5]).add(c0.set(-0.16, -0.5, -0.1).applyQuaternion(body.quaternion));
    p[2].lerpVectors(p[1], p[4], 0.4).add(c0.set(0.05, 0, 0.35)).setY(0.025);
    p[3].lerpVectors(p[1], p[4], 0.85).add(c0.set(0, 0, 0.16)).setY(0.06);
    for (let i = 0; i <= HS; i++) {
      curve.getPoint(i / HS, c0);
      curve.getTangent(i / HS, tan);
      nor.crossVectors(tan, Math.abs(tan.y) > 0.9 ? FORE : UP).normalize();
      bin.crossVectors(tan, nor);
      for (let j = 0; j < HR; j++) {
        const a = (j / HR) * Math.PI * 2;
        const q = (i * HR + j) * 3;
        for (let k = 0; k < 3; k++) {
          const d = nor.getComponent(k) * Math.cos(a) + bin.getComponent(k) * Math.sin(a);
          hn[q + k] = d;
          hp[q + k] = c0.getComponent(k) + d * 0.0135;
        }
      }
    }
    hoseGeo.attributes.position.needsUpdate = hoseGeo.attributes.normal.needsUpdate = true;
  }

  // ---------- Posing ----------
  const [dir, mid, bend, end] = [V(), V(), V(), V()];
  // Two bones from `a` to `b`, bending towards `pole`. Returns the middle joint in `mid`.
  function reach(a: T.Vector3, b: T.Vector3, l1: number, l2: number, pole: T.Vector3) {
    dir.subVectors(b, a);
    const d = clamp(dir.length(), 0.05, (l1 + l2) * 0.999);
    dir.normalize();
    const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    bend.copy(pole).addScaledVector(dir, -pole.dot(dir)).normalize();
    mid.copy(a).addScaledVector(dir, along).addScaledVector(bend, Math.sqrt(Math.max(0, l1 * l1 - along * along)));
    end.copy(a).addScaledVector(dir, d);
  }
  const lay = (o: T.Object3D, from: T.Vector3, to: T.Vector3) => {
    o.position.copy(from);
    o.quaternion.setFromUnitVectors(DOWN, tan.subVectors(to, from).normalize());
  };

  const REST = { yaw: 0, pitch: -0.5 };
  let yaw = 0;
  let pitch = REST.pitch;
  let hipYaw = 0;
  let walk = 0;
  let phase = 0;
  let turned = false;
  const aim = V();
  const joint = V();
  const hold = V();
  const pole = V();

  /**
   * target: where the water should land, in the worker's own space, or null to stand easy.
   * travel: how far the ground moved under him since the last frame, in the same space.
   */
  function pose(dt: number, t: number, target: T.Vector3 | null, travel: T.Vector3, restYaw: number, still: boolean) {
    const speed = dt > 0 ? Math.hypot(travel.x, travel.z) / dt : 0;
    const walking = !still && speed > 0.35;
    walk += ((walking ? 1 : 0) - walk) * (still ? 1 : 1 - Math.exp(-dt * 9));
    phase += Math.min(Math.hypot(travel.x, travel.z), 0.12) * 4.6;

    let wantYaw = restYaw;
    let wantPitch = REST.pitch;
    if (walking) wantYaw = Math.atan2(travel.x, travel.z);
    else if (target) {
      wantYaw = Math.atan2(target.x, target.z);
      wantPitch = clamp(Math.atan2(target.y - 1.15, Math.max(0.5, Math.hypot(target.x, target.z) - 0.4)), -0.85, 1.05);
    }
    const k = still || !turned ? 1 : 1 - Math.exp(-dt * 7);
    turned = true;
    yaw += near(wantYaw - yaw) * k;
    pitch += (wantPitch - pitch) * k;

    // Feet stay planted until the turn is too far, then he shuffles round one foot at a time.
    for (const [i, leg] of legs.entries()) {
      const other = legs[1 - i];
      if (still || k === 1 || walk > 0.5) {
        leg.yaw = yaw;
        leg.step = 1;
      } else if (leg.step < 1) {
        leg.step = Math.min(1, leg.step + dt * 3.6);
        const s = leg.step * leg.step * (3 - 2 * leg.step);
        leg.yaw = leg.from + near(yaw - leg.from) * s;
      } else if (other.step >= 1 && Math.abs(near(yaw - leg.yaw)) > 0.4) {
        leg.step = 0;
        leg.from = leg.yaw;
      }
    }
    hipYaw = legs[0].yaw + near(legs[1].yaw - legs[0].yaw) / 2;

    const breathe = still ? 0 : Math.sin(t * 1.7) * 0.004;
    const bob = walk * Math.abs(Math.sin(phase)) * 0.03;
    const hipY = HIP - 0.035 + bob;
    hips.position.set(0, hipY, 0);
    hips.rotation.set(0, hipYaw + near(yaw - hipYaw) * 0.35, 0);
    body.position.set(0, hipY + breathe, 0);
    body.rotation.set(0.07 + walk * 0.05 - Math.max(0, pitch) * 0.13, yaw - 0.22 * (1 - walk), 0, "YXZ");
    head.rotation.set(-pitch * 0.55 - 0.05, 0.2 * (1 - walk), 0);

    for (const leg of legs) {
      const s = leg.side;
      const sin = Math.sin(phase + (s > 0 ? 0 : Math.PI));
      const cos = Math.cos(phase + (s > 0 ? 0 : Math.PI));
      const lift = Math.max(0, cos) * 0.11 * walk + Math.sin(leg.step * Math.PI) * 0.06 * (1 - walk);
      hold.set(s * T.MathUtils.lerp(0.15, 0.085, walk), ANKLE + lift, T.MathUtils.lerp(s > 0 ? 0.17 : -0.15, sin * 0.3, walk)).applyAxisAngle(UP, leg.yaw);
      joint.set(s * 0.088, -0.05, 0).applyQuaternion(hips.quaternion).add(hips.position);
      pole.set(s * 0.18, 0, 1).applyAxisAngle(UP, leg.yaw);
      reach(joint, hold, THIGH, SHIN, pole);
      lay(leg.upper, joint, mid);
      lay(leg.lower, mid, end);
      leg.boot.position.copy(mid);
      leg.boot.quaternion.copy(leg.lower.quaternion);
      leg.foot.position.copy(end);
      leg.foot.rotation.set(walk * Math.max(0, -sin) * lift * 5, leg.yaw + s * T.MathUtils.lerp(0.28, 0.04, walk), 0, "YXZ");
    }

    // Wand: held at the right hip, both hands on it, lined up with the target.
    const up = Math.max(0, pitch);
    wand.position.set(-0.17, 1.03 + up * 0.17 + bob + breathe, 0.2 - up * 0.03).applyAxisAngle(UP, yaw);
    if (target && !walking) aim.copy(target).sub(wand.position).normalize();
    else aim.set(0.28, Math.tan(REST.pitch), 1).applyAxisAngle(UP, yaw).normalize();
    aim.y = clamp(aim.y, -0.85, 0.9);
    aim.normalize();
    const kq = still || k === 1 ? 1 : 1 - Math.exp(-dt * 11);
    wandGoal.quaternion.identity();
    wandGoal.up.set(0, 1, 0);
    wandGoal.position.set(0, 0, 0);
    wandGoal.lookAt(aim);
    wand.quaternion.slerp(wandGoal.quaternion, kq);

    for (const arm of arms) {
      const s = arm.side;
      const right = s < 0;
      joint.set(s * 0.172, 0.442, -0.01).applyQuaternion(body.quaternion).add(body.position);
      hold.set(0, right ? -0.055 : -0.012, right ? -0.03 : 0.35).applyQuaternion(wand.quaternion).add(wand.position);
      // The wrist sits a little behind the grip.
      aim.set(s * 0.045, right ? 0.02 : -0.035, right ? -0.05 : -0.04).applyQuaternion(wand.quaternion);
      hold.add(aim);
      pole.set(s * 0.75, -1, right ? -0.7 : -0.1).applyQuaternion(body.quaternion);
      reach(joint, hold, ARM, FORE_ARM, pole);
      lay(arm.upper, joint, mid);
      arm.sleeve.position.copy(joint);
      arm.sleeve.quaternion.copy(arm.upper.quaternion);
      lay(arm.lower, mid, end);
      arm.cuff.position.copy(mid);
      arm.cuff.quaternion.copy(arm.lower.quaternion);
      arm.hand.position.copy(end).sub(aim);
      arm.hand.quaternion.copy(wand.quaternion);
      if (right) arm.hand.rotateX(-0.9);
    }
    bendHose();
  }
  const wandGoal = new T.Object3D();

  // Each rigid part becomes one mesh; the printed name is see-through, so it stays on its own.
  for (const part of [body, head, hips, wand, machine, ...arms.map((a) => a.hand), ...legs.map((l) => l.foot)])
    fuse(part, part.children.filter((c): c is T.Mesh<T.BufferGeometry, T.MeshStandardMaterial> => c instanceof T.Mesh && !(c.material as T.Material).transparent));

  return {
    root,
    machine,
    pose,
    /** World position of the nozzle. */
    muzzle: (out: T.Vector3) => {
      wand.updateWorldMatrix(true, false);
      return out.copy(tip).applyMatrix4(wand.matrixWorld);
    },
    /** Changes when he has moved enough for his shadow to need redrawing. */
    stance: () => yaw + pitch * 1.7 + phase * 0.6 + legs[0].step + legs[1].step,
  };
}
