import * as T from "three";
import { TRIM, type Kit, type SceneSet } from "../kit";

// A small row of shops: brick front, awnings, a sidewalk people walk on and the parking in front of it.
export function shopRow(k: Kit): SceneSet {
  const { box, solid, washable, flat, brick, slab } = k;
  const W = 27;
  box(W, 5, 9, 0x9a8f86, 0, 2.5, -4.55);
  const facade = washable("facade", "siding", new T.PlaneGeometry(W, 5), brick(14, 5), [W, 5], (m) => m.position.set(0, 2.5, 0));
  box(W + 0.3, 0.3, 0.5, TRIM, 0, 5.1, 0.05);

  const shops: [string, string, number][] = [["BAKERY", "#a81c2e", 0xa81c2e], ["BOOKS", "#1f3a6e", 0x1f3a6e], ["BARBER", "#a81c2e", 0xa81c2e], ["HARDWARE", "#1f3a6e", 0x1f3a6e]];
  shops.forEach(([name, hex, color], i) => {
    const x = -W / 2 + 3.375 + i * 6.75;
    k.glass(3.3, 2.2, x - 0.75, 1.5, 0.06);
    k.glass(1.05, 2.2, x + 1.85, 1.4, 0.06);
    box(5.4, 0.35, 0.16, TRIM, x, 0.2, 0.06);
    for (const px of [-2.45, 0.95, 1.27, 2.43]) box(0.1, 2.5, 0.14, TRIM, x + px, 1.4, 0.08);
    box(5, 0.12, 0.14, TRIM, x, 2.65, 0.08);
    // Awning with a striped cloth
    const cloth = k.tex(256, 32, (g, w, h) => {
      for (let s = 0; s < 10; s++) {
        g.fillStyle = s % 2 ? "#ffffff" : hex;
        g.fillRect((s * w) / 10, 0, w / 10 + 1, h);
      }
    });
    const a = solid(new T.PlaneGeometry(5.4, 1.5), 0xffffff, x, 2.88, 0.66, { map: cloth, side: T.DoubleSide });
    a.rotation.x = -1.05;
    // Sign
    const sign = k.tex(1024, 160, (g, w, h) => {
      g.fillStyle = hex;
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#fff";
      g.font = `400 104px ${k.face}, Georgia, serif`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(name, w / 2, h / 2 + 6);
    });
    box(4.9, 0.78, 0.1, color, x, 3.95, 0.07);
    solid(new T.PlaneGeometry(4.7, 0.734), 0xffffff, x, 3.95, 0.14, { map: sign });
  });

  const walk = washable("walk", "concrete", new T.PlaneGeometry(32, 4.2), slab(16, 2), [32, 4.2], flat(0, 0.16, 2.15));
  box(32, 0.15, 4.2, 0xcfc9bd, 0, 0.075, 2.15);
  const lot = solid(new T.PlaneGeometry(120, 26), 0x4f555d, 0, 0.02, 17.2, { roughness: 0.95 });
  lot.rotation.x = -Math.PI / 2;
  lot.castShadow = false;
  for (let i = -5; i <= 5; i++) {
    if (Math.abs(i) > 5) continue;
    box(0.1, 0.012, 4.6, 0xf1efe8, i * 2.9, 0.03, 6.9);
    if (i < 5) box(1.7, 0.13, 0.2, 0xd6d1c5, i * 2.9 + 1.45, 0.08, 4.95);
  }
  for (const x of [-6.75, 0, 6.75]) {
    box(1.5, 0.5, 0.55, 0x2a4a80, x, 0.41, 0.75);
    k.leaf(x - 0.35, 0.85, 0.75, 0.36, 0x4c7238, x * 9 + 40);
    k.leaf(x + 0.35, 0.85, 0.75, 0.36, 0x5d8444, x * 9 + 60);
  }
  k.lawn();
  k.oak(-20, -2, 1.3, 14);
  k.oak(20.5, -3, 1.5, 61);
  k.oak(27, -12, 1.4, 35);
  k.treeline();
  k.flag(15.4, 2.4, 8);
  return { leads: { facade, walk } };
}
