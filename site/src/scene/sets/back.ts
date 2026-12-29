import * as T from "three";
import { NAVY, RED, TRIM, type Kit, type SceneSet } from "../kit";

// The back yard: a timber deck off the kitchen, a concrete patio beside it, and the fence behind the neighbours.
export function backYard(k: Kit): SceneSet {
  const { box, solid, washable, flat, lap, shingle, slab, planks } = k;

  // Back of the house
  box(17, 3.5, 6, TRIM, 0, 1.75, -3.05);
  const siding = washable("siding", "siding", new T.PlaneGeometry(17, 3.5), lap(8, 15), [17, 3.5], (m) => m.position.set(0, 1.75, 0));
  const L = Math.hypot(4.2, 3.4);
  washable("roof", "roof", new T.PlaneGeometry(18.2, L), shingle(7, 2.4), [18.2, L], (m) => {
    m.position.set(0, 5.02, -1.45);
    m.rotation.x = -Math.atan2(4.2, 3.4);
  });
  box(18.3, 0.26, 0.14, TRIM, 0, 3.32, 0.72);
  box(1.1, 2.4, 1.1, 0x8c3b32, 5.4, 6.7, -3.4);
  box(1.35, 0.2, 1.35, 0xd8d2c6, 5.4, 7.95, -3.4);
  k.windowUnit(-6.6, 2.05, 0, 1.2, 1.4);
  k.windowUnit(6.4, 2.05, 0, 1.5, 1.4);
  // Sliding door from the kitchen
  k.glass(2.7, 2.2, -2.6, 1.62, 0.06);
  for (const x of [-3.98, -2.6, -1.22]) box(0.11, 2.3, 0.12, TRIM, x, 1.62, 0.08);
  for (const y of [0.5, 2.76]) box(2.9, 0.13, 0.14, TRIM, -2.6, y, 0.08);
  // Back door to the patio
  box(1.15, 2.4, 0.12, RED, 2.4, 1.24, 0.06, { roughness: 0.4 });
  box(1.45, 0.15, 0.16, TRIM, 2.4, 2.52, 0.09);
  for (const s of [-1, 1]) box(0.15, 2.45, 0.16, TRIM, 2.4 + s * 0.66, 1.24, 0.09);

  // Deck
  const deck = washable("deck", "wood", new T.PlaneGeometry(8, 5), planks(8, 1), [8, 5], flat(-4, 0.5, 2.55));
  const timber = 0x9a5a34;
  box(8.1, 0.42, 0.08, timber, -4, 0.27, 5.06);
  box(0.08, 0.42, 5, timber, -8.02, 0.27, 2.55);
  box(0.08, 0.42, 5, timber, 0.02, 0.27, 2.55);
  washable("deck", "wood", new T.PlaneGeometry(2.6, 0.55), planks(2.6, 1), [2.6, 0.55], flat(-4, 0.27, 5.4));
  box(2.6, 0.25, 0.55, timber, -4, 0.135, 5.4);
  const rail = (x0: number, z0: number, x1: number, z1: number) => {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const turn = x0 === x1 ? Math.PI / 2 : 0;
    for (const y of [0.72, 1.42]) box(len, 0.09, 0.1, TRIM, (x0 + x1) / 2, y, (z0 + z1) / 2).rotation.y = turn;
    const n = Math.round(len / 0.24);
    for (let i = 0; i <= n; i++) {
      const post = i === 0 || i === n;
      box(post ? 0.13 : 0.045, post ? 1.05 : 0.7, post ? 0.13 : 0.045, TRIM, x0 + ((x1 - x0) * i) / n, post ? 1.02 : 1.07, z0 + ((z1 - z0) * i) / n);
    }
  };
  rail(-7.95, 0.2, -7.95, 5);
  rail(-7.95, 5, -5.4, 5);
  rail(-2.6, 5, -0.05, 5);

  // Patio, moved furniture and a planter waiting on the grass
  const patio = washable("patio", "concrete", new T.PlaneGeometry(8, 7), slab(3, 3), [8, 7], flat(4.2, 0.035, 3.6));
  const chair = (x: number, z: number, turn: number) => {
    const g = new T.Group();
    const add = (m: T.Mesh) => g.add(m);
    add(box(0.75, 0.08, 0.75, NAVY, 0, 0.48, 0));
    add(box(0.75, 0.85, 0.08, NAVY, 0, 0.95, -0.36)).rotation.x = 0;
    for (const a of [-0.33, 0.33]) for (const b of [-0.33, 0.33]) add(box(0.06, 0.48, 0.06, NAVY, a, 0.24, b));
    g.position.set(x, 0, z);
    g.rotation.y = turn;
    k.scene.add(g);
  };
  chair(9.9, 3.4, -0.7);
  chair(11.2, 4.5, -1.1);
  solid(new T.CylinderGeometry(0.75, 0.75, 0.07, 28), TRIM, 10.6, 0.78, 2.4);
  solid(new T.CylinderGeometry(0.06, 0.06, 0.78, 10), TRIM, 10.6, 0.39, 2.4);
  for (const x of [8.95, -9.2]) {
    solid(new T.CylinderGeometry(0.42, 0.32, 0.6, 18), 0xa9583a, x, 0.3, 0.9);
    k.leaf(x, 0.95, 0.9, 0.55, 0x4c7238, x * 13);
  }

  k.lawn();
  k.grass(5200, [-19, 17, 0.8, 15], (x, z) => (x > -8.2 && x < 8.4 && z < 7.3));
  const fence = k.fence(-15.4, -1, 13);
  k.fence(15.4, -1, 13);
  k.oak(-15, -7, 1.1, 14);
  k.oak(15.6, -6, 1.3, 61);
  k.oak(-24, -12, 1.4, 35);
  for (const [x, r] of [[-7.9, 0.5], [-9.9, 0.6], [4.4, 0.45], [5.5, 0.55], [7.6, 0.5]]) k.shrub(x, x < 0 ? 0.6 : 0.35, r * (x > 0 && x < 8 ? 0.7 : 1));
  k.neighbour(-32, -14, 0xc9b79c);
  k.neighbour(31, -14, 0xb7a58f);
  k.treeline();

  return { leads: { siding, deck, patio, fence } };
}
