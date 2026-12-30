import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Joins many small still pieces into a few big ones, so a phone draws a scene in dozens of steps instead of hundreds.
// Colour, roughness and metalness move from each piece's material onto its vertices.

type Piece = T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>;

const finish = (s: T.WebGLProgramParametersWithUniforms) => {
  s.vertexShader = s.vertexShader
    .replace("#include <common>", "#include <common>\nattribute vec2 finish;varying vec2 vFinish;")
    .replace("#include <begin_vertex>", "#include <begin_vertex>\nvFinish=finish;");
  s.fragmentShader = s.fragmentShader
    .replace("#include <common>", "#include <common>\nvarying vec2 vFinish;")
    .replace("#include <roughnessmap_fragment>", "float roughnessFactor=vFinish.x;")
    .replace("#include <metalnessmap_fragment>", "float metalnessFactor=vFinish.y;");
};

/** Replace `pieces` with joined meshes under `parent`. Pieces whose material has its own shader are only joined to their own kind. */
export function fuse(parent: T.Object3D, pieces: Piece[]) {
  parent.updateWorldMatrix(true, true);
  const inverse = parent.matrixWorld.clone().invert();
  const groups = new Map<string, Piece[]>();
  for (const m of pieces) {
    const a = m.material;
    const own = a.userData.kind as string | undefined;
    const key = [own, a.map?.uuid, a.side, a.emissive.getHex(), m.castShadow, m.receiveShadow].join();
    groups.set(key, [...(groups.get(key) ?? []), m]);
  }
  for (const list of groups.values()) {
    const from = list[0].material;
    const own = Boolean(from.userData.kind);
    const parts = list.map((m) => {
      m.updateWorldMatrix(true, false);
      const g = m.geometry.clone().applyMatrix4(m.matrixWorld.clone().premultiply(inverse));
      const n = g.attributes.position.count;
      if (!g.index) g.setIndex(Array.from({ length: n }, (_, i) => i));
      if (!from.map) g.deleteAttribute("uv");
      const { color, roughness, metalness } = m.material;
      const c = new Float32Array(n * 3);
      const f = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) {
        c.set([color.r, color.g, color.b], i * 3);
        f.set([roughness, metalness], i * 2);
      }
      g.setAttribute("color", new T.BufferAttribute(c, 3));
      if (!own) g.setAttribute("finish", new T.BufferAttribute(f, 2));
      return g;
    });
    const geo = mergeGeometries(parts);
    parts.forEach((g) => g.dispose());
    if (!geo) continue;
    // Plain materials can be shared with pieces elsewhere, so they are copied. Window glow is looked up by reference, so it isn't.
    const mat = own || from.emissive.getHex() ? from : from.clone();
    mat.color.set(0xffffff);
    mat.vertexColors = true;
    if (!own) {
      mat.onBeforeCompile = finish;
      mat.customProgramCacheKey = () => "finish";
    }
    const joined = new T.Mesh(geo, mat);
    joined.castShadow = list[0].castShadow;
    joined.receiveShadow = list[0].receiveShadow;
    for (const m of list) {
      m.removeFromParent();
      m.geometry.dispose();
    }
    parent.add(joined);
  }
}
