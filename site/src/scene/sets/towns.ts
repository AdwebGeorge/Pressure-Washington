import * as T from "three";
import { seeded, TRIM, type Kit, type SceneSet, type Washer } from "../kit";
import { towns } from "@/lib/towns";

// The launch area as a model: each town sits where it really is relative to the others.
export function townModel(k: Kit): SceneSet {
  const { box, washable, solid, lap, shingle } = k;
  k.lawn(0x86a352);
  const leads: Record<string, Washer> = {};
  const wall = lap(2, 7);
  const roofTex = shingle(2, 1);
  towns.forEach((town, n) => {
    const r = seeded(40 + n * 17);
    const [cx, cz] = town.at;
    const spots: [number, number][] = [];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + 0.35 + (r() - 0.5) * 0.25;
      const d = i % 2 ? 2.15 : 3.15;
      spots.push([cx + Math.cos(a) * d * 1.1, cz + Math.sin(a) * d * 0.86]);
    }
    spots.forEach(([x, z], i) => {
      const w = 1.05 + r() * 0.35;
      const h = 0.55 + r() * 0.2;
      const d = 0.85;
      box(w, h, d, TRIM, x, h / 2, z);
      const front = washable(town.key, "siding", new T.PlaneGeometry(w, h), wall, [w * 3, h * 3], (m) => m.position.set(x, h / 2, z + d / 2 + 0.006));
      box(0.17, 0.32, 0.03, i % 2 ? 0xa81c2e : 0x2a4a80, x + (r() - 0.5) * 0.4, 0.16, z + d / 2 + 0.015);
      const L = Math.hypot(0.52, 0.42);
      for (const s of [1, -1])
        washable(town.key, "roof", new T.PlaneGeometry(w + 0.16, L), roofTex, [w * 3, L * 3], (m) => {
          m.position.set(x, h + 0.2, z + s * 0.25);
          m.rotation.x = -s * Math.atan2(0.52, 0.42);
        });
      const tri = new T.Shape([new T.Vector2(-0.44, 0), new T.Vector2(0.44, 0), new T.Vector2(0, 0.38)]);
      for (const s of [-1, 1]) solid(new T.ShapeGeometry(tri), TRIM, x + (s * w) / 2, h, z, { side: T.DoubleSide }).rotation.y = Math.PI / 2;
      if (!i) leads[town.key] = front;
      if (i % 3 === 1) k.leaf(x + 1.05, 0.48, z + 0.25, 0.42, 0x4f7238, i * 7 + n);
    });
    k.flag(cx, cz, 3.1, 0.62);
    const small = window.innerWidth < 700;
    k.label(town.name, cx, small ? 4.4 : 4.1, cz, small ? 0.036 : 0.032);
  });
  const r = seeded(77);
  for (let i = 0, placed = 0; i < 400 && placed < 46; i++) {
    const x = -26 + r() * 52;
    const z = -13 + r() * 24;
    if (towns.some((t) => Math.hypot(t.at[0] - x, (t.at[1] - z) * 1.2) < 5)) continue;
    k.leaf(x, 0.42 + r() * 0.2, z, 0.5 + r() * 0.35, [0x4f7238, 0x5c8140, 0x46683a][placed % 3], i + 5);
    placed++;
  }
  k.treeline(-34);
  return { leads };
}
