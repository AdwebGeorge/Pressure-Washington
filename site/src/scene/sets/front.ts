import * as T from "three";
import { RED, TRIM, V, seeded, type Kit, type SceneSet } from "../kit";

// The front yard: main body with its ridge along x, a garage wing with a street-facing gable, gutter, drive, walk and fence.
export function frontYard(k: Kit): SceneSet {
  const { box, solid, washable, lap, shingle, slab, flat, scene } = k;

  // Shell and roof
  const slope = (x: number, z0: number, y0: number, z1: number, y1: number) => {
    const L = Math.hypot(z1 - z0, y1 - y0);
    return washable("roof", "roof", new T.PlaneGeometry(12.1, L), shingle(5, 2.6), [12.1, L], (m) => {
      m.position.set(x, (y0 + y1) / 2, (z0 + z1) / 2);
      m.rotation.x = -Math.atan2(z0 - z1, y1 - y0);
    });
  };
  box(11, 3.5, 8, TRIM, -2.5, 1.75, -4.05);
  const siding = washable("siding", "siding", new T.PlaneGeometry(11, 3.5), lap(5, 15), [11, 3.5], (m) => m.position.set(-2.5, 1.75, 0));
  const roof = slope(-2.55, 0.65, 3.32, -4.1, 7);
  slope(-2.55, -8.8, 3.32, -4, 7).rotation.x = Math.atan2(4.8, 3.68);
  {
    const s = new T.Shape([new T.Vector2(-4.6, 0), new T.Vector2(4.6, 0), new T.Vector2(0, 3.6)]);
    solid(new T.ShapeGeometry(s), TRIM, -8, 3.4, -4.05, { side: T.DoubleSide }).rotation.y = -Math.PI / 2;
  }
  box(6.6, 3.5, 10.5, TRIM, 6.3, 1.75, -2.8);
  {
    const [x0, x1, h, peak] = [3, 9.6, 3.5, 6.45];
    const s = new T.Shape([[x0, 0], [x1, 0], [x1, h], [(x0 + x1) / 2, peak], [x0, h]].map(([x, y]) => new T.Vector2(x, y)));
    const g = new T.ShapeGeometry(s);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) g.attributes.uv.setXY(i, (p.getX(i) - x0) / (x1 - x0), p.getY(i) / peak);
    washable("siding", "siding", g, lap(3, 28), [6.6, 6.45], (m) => m.position.set(0, 0, 2.5));
  }
  for (const sgn of [-1, 1]) {
    const L = Math.hypot(3.85, 3.4);
    const m = washable("roof", "roof", new T.PlaneGeometry(11.4, L), shingle(5, 2), [11.4, L]);
    const up = V(-sgn * 3.85, 3.4, 0).normalize();
    const along = V(0, 0, -sgn);
    m.matrixAutoUpdate = false;
    m.matrix.makeBasis(along, up, along.clone().cross(up)).setPosition(6.3 + sgn * 1.93, 4.92, -2.75);
    const barge = box(0.16, 0.34, 5.2, TRIM, 6.3 + sgn * 1.93, 4.86, 2.98);
    barge.rotation.order = "ZYX";
    barge.rotation.set(0, Math.PI / 2, -sgn * Math.atan2(3.4, 3.85));
  }
  box(12.2, 0.26, 0.14, TRIM, -2.5, 3.3, 0.72);
  box(1, 2.6, 1, 0x8c3b32, -5.2, 6.7, -5.2);
  box(1.25, 0.2, 1.25, 0xd8d2c6, -5.2, 8.05, -5.2);

  // Gutter: an open trough along the front eave, full of leaves, and its downspout
  const GX = -2.5;
  const GW = 12.2;
  const trough = washable("gutter", "gutter", new T.PlaneGeometry(GW, 0.26), null, [GW, 0.26], flat(GX, 3.34, 0.92));
  trough.material.color.set(0xdfe3e4);
  box(GW, 0.26, 0.035, TRIM, GX, 3.37, 1.06);
  box(0.035, 0.26, 0.3, TRIM, GX - GW / 2, 3.37, 0.92);
  box(0.17, 3.1, 0.17, TRIM, -8.25, 1.65, 0.62);
  box(0.17, 0.17, 0.5, TRIM, -8.25, 0.14, 0.85);
  const LEAVES = 620;
  const leaves = new T.InstancedMesh(new T.PlaneGeometry(0.15, 0.09), new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 1 }), LEAVES);
  const spots: { u: number; m: T.Matrix4 }[] = [];
  {
    const r = seeded(33);
    const o = new T.Object3D();
    const c = new T.Color();
    for (let i = 0; i < LEAVES; i++) {
      const u = r();
      o.position.set(GX - GW / 2 + 0.1 + u * (GW - 0.2), 3.38 + r() * 0.17, 0.81 + r() * 0.24);
      o.rotation.set(-Math.PI / 2 + (r() - 0.5) * 1.6, (r() - 0.5) * 1.4, r() * 6);
      o.scale.setScalar(0.7 + r() * 0.8);
      o.updateMatrix();
      spots.push({ u, m: o.matrix.clone() });
      leaves.setMatrixAt(i, o.matrix);
      leaves.setColorAt(i, c.setHex([0x7a5a2c, 0x9a6a2e, 0x5e4a26, 0x6f7234, 0x8a4a24][i % 5]));
    }
    leaves.castShadow = true;
    scene.add(leaves);
  }
  const gone = new T.Matrix4().makeScale(0, 0, 0);
  let cleared = -1;

  // Garage door, windows, front door, porch
  const door = k.tex(512, 300, (g, w, h) => {
    g.fillStyle = "#fdfdfb";
    g.fillRect(0, 0, w, h);
    for (let y = 0; y < 4; y++)
      for (let x = 0; x < 8; x++) {
        g.fillStyle = "rgba(40,56,86,.28)";
        g.fillRect(x * 64 + 7, y * 75 + 9, 50, 57);
        g.fillStyle = y ? "#f4f4f1" : "#40587f";
        g.fillRect(x * 64 + 10, y * 75 + 12, 45, 52);
      }
  });
  washable("siding", "siding", new T.PlaneGeometry(5, 2.75), door, [5, 2.75], (m) => m.position.set(6.3, 1.38, 2.56));
  box(5.4, 0.24, 0.16, TRIM, 6.3, 2.88, 2.56);
  for (const x of [3.72, 8.88]) box(0.22, 2.95, 0.16, TRIM, x, 1.47, 2.56);
  k.windowUnit(-6.1, 1.95, 0, 1.35, 1.7);
  k.windowUnit(-3.15, 1.95, 0, 1.35, 1.7);
  k.windowUnit(6.3, 4.55, 2.5, 1.1, 1.1, false);
  box(1.25, 2.5, 0.12, RED, 0.35, 1.3, 0.07, { roughness: 0.4 });
  box(1.55, 0.16, 0.18, TRIM, 0.35, 2.66, 0.1);
  for (const s of [-1, 1]) box(0.16, 2.6, 0.18, TRIM, 0.35 + s * 0.72, 1.3, 0.1);
  solid(new T.SphereGeometry(0.06, 12, 8), 0xe2b64a, 0.82, 1.25, 0.18, { metalness: 0.8, roughness: 0.25 });
  box(3.6, 0.22, 2.2, 0xd9d3c7, 0.55, 0.11, 1.1);
  box(3.9, 0.24, 2.5, TRIM, 0.55, 3.18, 1.2);
  for (const x of [-1.1, 2.2]) solid(new T.CylinderGeometry(0.13, 0.16, 3, 16), TRIM, x, 1.62, 2.1);

  // Ground
  k.lawn();
  const drive = washable("drive", "concrete", new T.PlaneGeometry(5.8, 12.6), slab(2, 4), [5.8, 12.6], flat(6.3, 0.03, 8.85));
  washable("drive", "concrete", new T.PlaneGeometry(1.5, 12.8), slab(1, 7), [1.5, 12.8], flat(0.4, 0.028, 8.6));
  washable("drive", "concrete", new T.PlaneGeometry(90, 1.7), slab(50, 1), [90, 1.7], flat(0, 0.026, 15.9));
  const street = solid(new T.PlaneGeometry(260, 9), 0x555b63, 0, 0.02, 23, { roughness: 0.95 });
  street.rotation.x = -Math.PI / 2;
  street.castShadow = false;
  box(200, 0.16, 0.25, 0xc8c3b8, 0, 0.08, 18.4);
  const fence = k.fence(-14.6, -1.2, 13);
  k.fence(14.2, -1.2, 9);

  // Planting and surroundings
  k.oak(-17, -6, 0.82, 11);
  k.oak(16.8, 3.5, 1.25, 77);
  k.oak(-23.5, -10, 1, 31);
  k.oak(14, -13, 1.7, 51);
  for (const [x, r] of [[-7.3, 0.55], [-6.2, 0.62], [-5, 0.52], [-4, 0.6], [-2.6, 0.56], [-1.6, 0.42], [2.55, 0.45]]) k.shrub(x, 0.85, r);
  k.grass(6500, [-21, 17, 0.9, 14.9], (x) => (x > 3.2 && x < 9.4) || (x > -0.5 && x < 1.3));
  k.neighbour(-36, -7, 0xc9b79c);
  k.neighbour(34, -7, 0xb7a58f);
  k.neighbour(56, -7, 0xcfc6b4);
  k.treeline();
  k.flag(-8.9, 1.4);

  return {
    leads: { siding, roof, drive, fence, gutter: trough },
    update(_t, wipes) {
      // Leaves leave the trough from the downspout end as the clean line passes them.
      const w = Math.round((wipes.gutter ?? 0) * 100) / 100;
      if (w === cleared) return;
      cleared = w;
      spots.forEach(({ u, m }, i) => leaves.setMatrixAt(i, u < w * 1.02 ? gone : m));
      leaves.instanceMatrix.needsUpdate = true;
    },
  };
}
