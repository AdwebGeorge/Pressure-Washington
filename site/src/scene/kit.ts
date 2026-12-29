import * as T from "three";
import { fuse } from "./fuse";
import { createWorker } from "./worker";

// Shared parts for every 3D set: light, sky, washable surfaces, planting, the crew member and his water.

export type Surface = "siding" | "roof" | "concrete" | "wood" | "gutter";
export type Washer = T.Mesh<T.BufferGeometry, T.MeshStandardMaterial> & {
  userData: { group: string; ctx: CanvasRenderingContext2D; mask: T.CanvasTexture; wipeU: { value: number }; size: [number, number]; wipe: number };
};

const SURFACE_ID: Record<Surface, number> = { siding: 0, roof: 1, concrete: 2, wood: 3, gutter: 4 };
const MASK = 256;

export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => t * t * (3 - 2 * t);
export const seeded = (s: number) => () => (s = (s * 16807) % 2147483647) / 2147483647;

export const NAVY = 0x2a4a80;
export const RED = 0xa81c2e;
export const TRIM = 0xf7f6f2;

// Noise is read from a small random texture: one lookup where working it out would take four, which matters on phones.
const NOISE = `uniform sampler2D uNoise;
float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture2D(uNoise,(i+f+.5)/256.).r;}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}`;

const DIRT = `
float dirtAmt(vec2 p,vec2 uv,int k){
 if(k==0)return clamp(.42+.55*fbm(p*.9)+.5*(1.-smoothstep(0.,.45,uv.y))+.35*smoothstep(.75,1.,uv.y)-.12*n2(p*vec2(7.,.5)),0.,.93);
 if(k==1)return clamp(.30+1.05*smoothstep(.30,.72,fbm(vec2(p.x*1.5,p.y*.22)))+.25*fbm(p*2.),0.,.94);
 if(k==2)return clamp(.45+.75*fbm(p*.75)-.1*n2(p*5.),0.,.93);
 if(k==4)return clamp(.25+.9*smoothstep(.35,.7,n2(vec2(p.x*5.,p.y*.8)))+.4*(1.-uv.y),0.,.9);
 return clamp(.72+.3*fbm(p*vec2(3.,.7)),0.,.96);}
vec3 dirtCol(vec2 p,int k){float n=fbm(p*1.7+3.);
 if(k==0)return mix(vec3(.10,.13,.055),vec3(.25,.27,.13),n);
 if(k==1)return mix(vec3(.018,.02,.018),vec3(.055,.065,.045),n);
 if(k==2)return mix(vec3(.045,.045,.032),vec3(.15,.14,.095),n);
 if(k==4)return mix(vec3(.05,.05,.03),vec3(.14,.13,.08),n);
 return mix(vec3(.13,.13,.125),vec3(.26,.26,.245),n);}`;

export type Kit = ReturnType<typeof createKit>;

export function createKit(scene: T.Scene, opts: { flag?: boolean } = {}) {
  const small = window.innerWidth < 700;
  const grain = seeded(4711);
  const noise = new T.DataTexture(new Uint8Array(256 * 256).map(() => grain() * 256), 256, 256, T.RedFormat);
  noise.wrapS = noise.wrapT = T.RepeatWrapping;
  noise.magFilter = noise.minFilter = T.LinearFilter;
  noise.needsUpdate = true;
  const uNoise = { value: noise };
  const U = { time: { value: 0 }, dusk: { value: 0 } };
  const washers: Washer[] = [];
  const glow: T.MeshStandardMaterial[] = [];

  // ---------- Light and sky ----------
  scene.fog = new T.Fog(0xcfe0e8, 45, 130);
  const hemi = new T.HemisphereLight(0xdcefff, 0x7f8a5a, 1.5);
  const sun = new T.DirectionalLight(0xfff0d6, 3.4);
  sun.position.set(-16, 22, 20);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 1536 : 2048);
  Object.assign(sun.shadow.camera, { left: -24, right: 22, top: 20, bottom: -18, near: 1, far: 80 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.04;
  scene.add(hemi, sun, sun.target);

  const sky = new T.Mesh(
    new T.SphereGeometry(180, 32, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: { ...U, uNoise },
      vertexShader: `varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float time,dusk;varying vec3 d;${NOISE}
void main(){float y=clamp(d.y,0.,1.);
vec3 day=mix(vec3(.83,.91,.95),vec3(.36,.62,.84),pow(y,.55));
vec3 eve=mix(vec3(1.,.70,.45),vec3(.20,.27,.50),pow(y,.5));
vec3 c=mix(day,eve,dusk);vec2 p=d.xz/(d.y+.18)*1.5+time*.006;
float k=smoothstep(.50,.78,fbm(p))*smoothstep(.02,.22,d.y);
c=mix(c,mix(vec3(1.),vec3(1.,.74,.60),dusk),k*.85);gl_FragColor=vec4(c,1.);}`,
    }),
  );
  sky.renderOrder = 2; // after everything solid, so only the sky that shows is worked out
  scene.add(sky);

  const dayFog = new T.Color(0xcfe0e8);
  const eveFog = new T.Color(0xf2b98c);
  const daySun = new T.Color(0xfff0d6);
  const eveSun = new T.Color(0xff9c5a);
  function setDusk(d: number) {
    U.dusk.value = d;
    (scene.fog as T.Fog).color.copy(dayFog).lerp(eveFog, d);
    sun.color.copy(daySun).lerp(eveSun, d);
    sun.intensity = mix(3.4, 2.5, d);
    hemi.intensity = mix(1.5, 1.05, d);
    for (const m of glow) m.emissiveIntensity = d * 1.5;
  }

  // ---------- Drawn textures ----------
  function tex(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, rx = 1, ry = 1) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d")!, w, h);
    const t = new T.CanvasTexture(c);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }
  const lap = (rx: number, ry: number) =>
    tex(64, 128, (g, w, h) => {
      g.fillStyle = "#f6f5f0";
      g.fillRect(0, 0, w, h);
      const s = g.createLinearGradient(0, 0, 0, h);
      s.addColorStop(0, "rgba(60,72,90,.55)");
      s.addColorStop(0.09, "rgba(60,72,90,.10)");
      s.addColorStop(0.9, "rgba(255,255,255,0)");
      s.addColorStop(1, "rgba(255,255,255,.6)");
      g.fillStyle = s;
      g.fillRect(0, 0, w, h);
    }, rx, ry);
  const shingle = (rx: number, ry: number) =>
    tex(512, 512, (g, w, h) => {
      const r = seeded(9);
      g.fillStyle = "#596273";
      g.fillRect(0, 0, w, h);
      for (let y = 0; y < 8; y++)
        for (let x = -1; x < 8; x++) {
          g.fillStyle = `hsl(218 13% ${32 + r() * 13}%)`;
          g.fillRect(x * 64 + (y % 2) * 32 + 1, y * 64, 62, 61);
          g.fillStyle = "rgba(8,14,28,.5)";
          g.fillRect(x * 64 + (y % 2) * 32, y * 64 + 58, 64, 6);
        }
    }, rx, ry);
  const slab = (rx: number, ry: number) =>
    tex(512, 512, (g, w, h) => {
      const r = seeded(5);
      g.fillStyle = "#e4e0d6";
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 9000; i++) {
        g.fillStyle = r() > 0.5 ? "rgba(255,255,255,.35)" : "rgba(120,112,100,.22)";
        g.fillRect(r() * w, r() * h, 2, 2);
      }
      g.fillStyle = "rgba(90,84,76,.75)";
      g.fillRect(0, 0, w, 5);
      g.fillRect(0, 0, 4, h);
    }, rx, ry);
  const planks = (rx: number, ry: number) =>
    tex(256, 256, (g, _w, h) => {
      const r = seeded(3);
      for (let i = 0; i < 4; i++) {
        g.fillStyle = `hsl(${22 + r() * 6} ${54 + r() * 10}% ${47 + r() * 9}%)`;
        g.fillRect(i * 64, 0, 64, h);
        for (let k = 0; k < 26; k++) {
          g.fillStyle = "rgba(84,36,10,.17)";
          g.fillRect(i * 64 + r() * 62, 0, 1 + r() * 2, h);
        }
        g.fillStyle = "rgba(40,16,4,.8)";
        g.fillRect(i * 64, 0, 4, h);
      }
    }, rx, ry);
  const brick = (rx: number, ry: number) =>
    tex(256, 256, (g, w, h) => {
      const r = seeded(21);
      g.fillStyle = "#cfc4b6";
      g.fillRect(0, 0, w, h);
      for (let y = 0; y < 8; y++)
        for (let x = -1; x < 4; x++) {
          g.fillStyle = `hsl(${10 + r() * 8} ${38 + r() * 10}% ${40 + r() * 10}%)`;
          g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28);
        }
    }, rx, ry);

  // The page's own display face, once it has loaded.
  const face = getComputedStyle(document.documentElement).getPropertyValue("--font-bevan").trim() || "Georgia";
  function label(text: string, x: number, y: number, z: number, height: number) {
    const map = tex(1024, 192, (g, w, h) => {
      g.font = `400 104px ${face}, Georgia, serif`;
      const half = g.measureText(text).width / 2 + 44;
      g.fillStyle = "#fff";
      g.fillRect(w / 2 - half, 8, half * 2, h - 16);
      g.fillStyle = "#14233f";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(text, w / 2, h / 2 + 6);
    });
    const s = new T.Sprite(new T.SpriteMaterial({ map, transparent: true, toneMapped: false, fog: false, depthTest: false, sizeAttenuation: false }));
    s.position.set(x, y, z);
    s.scale.set((height * 1024) / 192, height, 1);
    s.renderOrder = 3;
    scene.add(s);
  }

  // ---------- Solids ----------
  const still: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[] = []; // joined together by settle()
  const std = (o: T.MeshStandardMaterialParameters) => new T.MeshStandardMaterial({ roughness: 0.85, ...o });
  function solid(geo: T.BufferGeometry, color: T.ColorRepresentation, x: number, y: number, z: number, o: T.MeshStandardMaterialParameters = {}) {
    const m = new T.Mesh(geo, std({ color, ...o }));
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
    still.push(m);
    return m;
  }
  const box = (w: number, h: number, d: number, color: T.ColorRepresentation, x: number, y: number, z: number, o?: T.MeshStandardMaterialParameters) =>
    solid(new T.BoxGeometry(w, h, d), color, x, y, z, o);

  // ---------- Washable surfaces ----------
  // `group` is what the page scrubs. The mask holds hand-painted clean spots; uWipe is the scroll-driven clean line.
  function washable(group: string, surface: Surface, geo: T.BufferGeometry, map: T.Texture | null, size: [number, number], place?: (m: T.Mesh) => void) {
    const c = document.createElement("canvas");
    c.width = c.height = MASK;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, MASK, MASK);
    const mask = new T.CanvasTexture(c);
    mask.generateMipmaps = false;
    mask.minFilter = T.LinearFilter;
    const wipeU = { value: 0 };
    const mat = std({ map, side: T.DoubleSide });
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uNoise, uMask: { value: mask }, uWipe: wipeU, uSize: { value: new T.Vector2(...size) }, uKind: { value: SURFACE_ID[surface] } });
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vD;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvD=uv;");
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", `#include <common>\nvarying vec2 vD;uniform sampler2D uMask;uniform float uWipe;uniform vec2 uSize;uniform int uKind;float wet;${NOISE}${DIRT}`)
        .replace(
          "#include <map_fragment>",
          `#include <map_fragment>
     vec2 dp=vD*uSize;float edge=1.-vD.y+(n2(dp*2.2)-.5)*.10+(n2(vec2(dp.x*6.,1.))-.5)*.08;
     float w=1.-smoothstep(uWipe*1.24-.12,uWipe*1.24-.05,edge);
     float cl=max(smoothstep(.12,.75,texture2D(uMask,vD).r+(n2(dp*5.)-.5)*.22),w);
     if(cl<.996)diffuseColor.rgb=mix(mix(diffuseColor.rgb,dirtCol(dp,uKind),dirtAmt(dp,vD,uKind)),diffuseColor.rgb,cl);
     wet=w*smoothstep(uWipe*1.24-.55,uWipe*1.24-.1,edge)*step(uWipe,.995);diffuseColor.rgb*=1.-.22*wet;`,
        )
        .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.22,wet);");
    };
    mat.customProgramCacheKey = () => "wash";
    const m = new T.Mesh(geo, mat) as unknown as Washer;
    m.castShadow = m.receiveShadow = true;
    place?.(m);
    scene.add(m);
    Object.assign(m.userData, { group, ctx, mask, wipeU, size, wipe: 0 });
    washers.push(m);
    return m;
  }

  function spot(w: Washer, u: number, v: number, radius: number, strength: number) {
    const { ctx: g, mask, size } = w.userData;
    g.save();
    g.translate(u * MASK, (1 - v) * MASK);
    g.scale((radius / size[0]) * MASK, (radius / size[1]) * MASK);
    const q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    q.addColorStop(0, `rgba(255,255,255,${strength})`);
    q.addColorStop(0.6, `rgba(255,255,255,${strength * 0.45})`);
    q.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = q;
    g.beginPath();
    g.arc(0, 0, 1, 0, 7);
    g.fill();
    g.restore();
    mask.needsUpdate = true;
  }
  function clearSpots() {
    for (const w of washers) {
      w.userData.ctx.fillStyle = "#000";
      w.userData.ctx.fillRect(0, 0, MASK, MASK);
      w.userData.mask.needsUpdate = true;
    }
  }

  const flat = (x: number, y: number, z: number) => (m: T.Mesh) => {
    m.position.set(x, y, z);
    m.rotation.x = -Math.PI / 2;
  };

  // ---------- Windows, planting, ground ----------
  let paneTex: T.Texture | null = null;
  function glass(w: number, h: number, x: number, y: number, z: number) {
    paneTex ??= tex(256, 256, (g, a, b) => {
      const s = g.createLinearGradient(0, 0, a, b);
      s.addColorStop(0, "#90b3c9");
      s.addColorStop(0.5, "#3b5878");
      s.addColorStop(1, "#22364f");
      g.fillStyle = s;
      g.fillRect(0, 0, a, b);
    });
    const m = solid(new T.PlaneGeometry(w, h), 0xffffff, x, y, z, { map: paneTex, roughness: 0.18, metalness: 0.1, emissive: 0xffb75e, emissiveIntensity: 0 });
    glow.push(m.material);
    return m;
  }
  function windowUnit(x: number, y: number, z: number, w: number, h: number, shutters = true) {
    glass(w, h, x, y, z + 0.05);
    for (const s of [-1, 1]) {
      box(0.12, h + 0.24, 0.12, TRIM, x + s * (w / 2 + 0.05), y, z + 0.06);
      box(w + 0.3, 0.14, 0.14, TRIM, x, y + s * (h / 2 + 0.06), z + 0.07);
      if (shutters) box(0.48, h + 0.1, 0.09, NAVY, x + s * (w / 2 + 0.42), y, z + 0.06);
    }
    box(0.07, h, 0.08, TRIM, x, y, z + 0.06);
    box(w, 0.07, 0.08, TRIM, x, y, z + 0.06);
  }

  // `at` keeps each clump's own coordinates once the clumps are joined.
  const leafy = (s: T.WebGLProgramParametersWithUniforms) => {
    s.uniforms.uNoise = uNoise;
    s.vertexShader = s.vertexShader
      .replace("#include <common>", `#include <common>\nattribute vec3 at;varying vec3 vL;${NOISE}`)
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvL=at;vec2 q=vec2(atan(at.z,at.x)*9.,at.y*7.);transformed+=normal*(n2(q)-.5)*.34;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 vL;${NOISE}`)
      .replace("#include <map_fragment>", "float lf=n2(vL.xy*9.+vL.z*5.)*.6+n2(vL.zy*19.+vL.x*8.)*.4;diffuseColor.rgb*=.5+lf*.95;");
  };
  function leaf(x: number, y: number, z: number, r: number, color: number, seed: number, far = false) {
    const g = far ? new T.SphereGeometry(r, 16, 10) : new T.SphereGeometry(r, small ? 24 : 32, small ? 16 : 20);
    const p = g.attributes.position;
    const q = seeded(Math.abs(seed | 0) + 1);
    const a = q() * 9;
    const b = q() * 9;
    const v = V();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p as T.BufferAttribute, i);
      const k = 1 + 0.13 * Math.sin(((v.x * 4) / r) * 0.8 + a) * Math.sin(((v.y * 5) / r) * 0.8 + b) + 0.08 * Math.sin((v.z * 11) / r + a);
      p.setXYZ(i, v.x * k, v.y * k * 0.82, v.z * k);
    }
    g.computeVertexNormals();
    g.setAttribute("at", p.clone());
    const m = solid(g, color, x, y, z, { roughness: 1 });
    m.castShadow = !far;
    m.material.userData.kind = "leaf";
    m.material.onBeforeCompile = leafy;
    m.material.customProgramCacheKey = () => "leaf";
    return m;
  }
  function oak(x: number, z: number, s: number, n: number) {
    solid(new T.CylinderGeometry(0.24 * s, 0.42 * s, 3.6 * s, 9), 0x5d4a3a, x, 1.8 * s, z);
    const blobs = [[0, 4.9, 0, 2.1], [-1.7, 4.2, 0.4, 1.5], [1.7, 4.3, -0.3, 1.6], [0.5, 4.1, 1.4, 1.4], [-0.5, 5.9, -0.5, 1.4]];
    blobs.forEach(([a, b, c, r], i) => leaf(x + a * s, b * s, z + c * s, r * s, [0x4f7238, 0x5c8140, 0x46683a][i % 3], n + i * 13));
  }
  const shrub = (x: number, z: number, r: number) => leaf(x, r * 0.75, z, r, Math.round(x * 7) % 2 ? 0x4c7238 : 0x5d8444, x * 97 + z * 31);

  function lawn(color = 0x7f9c4b) {
    const m = new T.Mesh(new T.PlaneGeometry(260, 260), std({ color, roughness: 1 }));
    m.rotation.x = -Math.PI / 2;
    m.receiveShadow = true;
    m.renderOrder = 1;
    m.material.onBeforeCompile = (s) => {
      s.uniforms.uNoise = uNoise;
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vG;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvG=position.xy;");
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", `#include <common>\nvarying vec2 vG;${NOISE}`)
        .replace("#include <map_fragment>", "diffuseColor.rgb*=.72+.55*fbm(vG*.35)+.12*step(.5,fract(vG.x*.42));");
    };
    scene.add(m);
    return m;
  }
  function grass(count: number, [x0, x1, z0, z1]: [number, number, number, number], skip: (x: number, z: number) => boolean) {
    const im = new T.InstancedMesh(new T.ConeGeometry(0.028, 0.26, 3, 1, true), std({ color: 0x86a94f, roughness: 1 }), count);
    const o = new T.Object3D();
    const c = new T.Color();
    const r = seeded(8);
    for (let i = 0; i < count; ) {
      const x = x0 + r() * (x1 - x0);
      const z = z0 + r() * (z1 - z0);
      if (skip(x, z)) continue;
      o.position.set(x, 0.11, z);
      o.rotation.set((r() - 0.5) * 0.6, r() * 6, (r() - 0.5) * 0.6);
      o.scale.setScalar(0.6 + r() * 0.9);
      o.updateMatrix();
      im.setMatrixAt(i, o.matrix);
      im.setColorAt(i, c.setHex(0xffffff).multiplyScalar(0.65 + r() * 0.5));
      i++;
    }
    im.receiveShadow = true;
    scene.add(im);
  }
  function treeline(z = -32) {
    const r = seeded(19);
    for (let i = 0; i < 34; i++) leaf(-80 + i * 4.9, 2 + r() * 1.4, z - r() * 10, 3.6 + r() * 2, 0x62805a, i + 200, true);
  }
  function neighbour(x: number, z: number, color: number) {
    box(15, 3.6, 9, color, x, 1.8, z);
    const m = solid(new T.ConeGeometry(9.6, 3.6, 4), 0x66605c, x, 5.4, z);
    m.rotation.y = Math.PI / 4;
    m.scale.set(1.15, 1, 0.78);
  }
  function fence(x: number, z: number, w: number, group = "fence") {
    const m = washable(group, "wood", new T.PlaneGeometry(w, 2.15), planks(w, 1), [w, 2.15], (f) => f.position.set(x, 1.14, z));
    box(w + 0.1, 0.12, 0.22, 0x9a5a34, x, 2.26, z);
    for (let i = 0; i <= Math.round(w / 2.5); i++) box(0.18, 2.5, 0.18, 0x8a5130, x - w / 2 + (i * w) / Math.round(w / 2.5), 1.25, z - 0.12);
    return m;
  }

  // The American flag, to the official proportions: fifty stars in nine staggered rows.
  function flag(x: number, z: number, h = 7.2, scale = 1) {
    if (opts.flag === false) return;
    const map = tex(1558, 820, (g, w, b) => {
      for (let i = 0; i < 13; i++) {
        g.fillStyle = i % 2 ? "#ffffff" : "#b22234";
        g.fillRect(0, (i * b) / 13, w, b / 13 + 1);
      }
      g.fillStyle = "#1c335c";
      g.fillRect(0, 0, b * 0.76, (b * 7) / 13);
      g.fillStyle = "#fff";
      for (let row = 0; row < 9; row++)
        for (let n = 0; n < (row % 2 ? 5 : 6); n++) {
          const cx = b * 0.0633 * (1 + n * 2 + (row % 2));
          const cy = b * 0.0538 * (row + 1);
          g.beginPath();
          for (let k = 0; k < 10; k++) {
            const q = (k * Math.PI) / 5 - Math.PI / 2;
            const d = b * 0.0308 * (k % 2 ? 0.382 : 1);
            g.lineTo(cx + Math.cos(q) * d, cy + Math.sin(q) * d);
          }
          g.fill();
        }
    });
    solid(new T.CylinderGeometry(0.05 * scale, 0.07 * scale, h, 10), 0xe8e8e4, x, h / 2, z, { metalness: 0.5, roughness: 0.35 });
    solid(new T.SphereGeometry(0.13 * scale, 14, 10), 0xe2b64a, x, h + 0.1, z, { metalness: 0.8, roughness: 0.25 });
    const f = new T.Mesh(new T.PlaneGeometry(2.9, 1.55, 24, 8), std({ map, side: T.DoubleSide }));
    f.position.set(x + 1.48 * scale, h - 0.85 * scale, z);
    f.scale.setScalar(scale);
    f.material.onBeforeCompile = (s) => {
      s.uniforms.time = U.time;
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nuniform float time;")
        .replace("#include <begin_vertex>", "vec3 transformed=position;transformed.z+=sin(uv.x*7.-time*3.6+uv.y)*.2*uv.x;transformed.y-=uv.x*uv.x*.16;");
    };
    scene.add(f);
  }

  // ---------- The crew member and his machine ----------
  // `man` is the spot a shot puts them on: the machine stands near its origin and he stands beside it.
  const man = new T.Group();
  const worker = createWorker(tex, face);
  worker.root.position.x = 1.75;
  worker.root.scale.setScalar(1.36);
  worker.machine.position.set(-0.95, 0, 0.1);
  man.add(worker.root);
  scene.add(man);

  // ---------- Water: a tight stream that opens into a fan, and mist where it lands ----------
  const N = small ? 1000 : 2600;
  const wp = new Float32Array(N * 3);
  const wa = new Float32Array(N);
  const ws = new Float32Array(N);
  const life = new Float32Array(N).map(() => Math.random());
  const kind = new Float32Array(N).map(() => Math.random());
  const jit = new Float32Array(N * 3).map(() => Math.random() * 2 - 1);
  const wg = new T.BufferGeometry();
  wg.setAttribute("position", new T.BufferAttribute(wp, 3));
  wg.setAttribute("a", new T.BufferAttribute(wa, 1));
  wg.setAttribute("s", new T.BufferAttribute(ws, 1));
  const pointScale = { value: 1 };
  const water = new T.Points(
    wg,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { px: pointScale },
      vertexShader: `attribute float a,s;uniform float px;varying float A;void main(){A=a;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=s*px/-p.z;}`,
      fragmentShader: `varying float A;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.95,.985,1.),A*pow(max(0.,1.-d),1.5));}`,
    }),
  );
  water.frustumCulled = false;
  scene.add(water);
  const jet = { on: 0, want: 0, at: V(0, 2, 0), goal: V(0, 2, 0), normal: V(0, 0, 1) };
  const nozzle = V();
  function flow(dt: number) {
    jet.on += (jet.want - jet.on) * Math.min(1, dt * 9);
    jet.at.lerp(jet.goal, Math.min(1, dt * 14));
    water.visible = jet.on > 0.02;
    if (!water.visible) return;
    const a = worker.muzzle(nozzle);
    const b = jet.at;
    const n = jet.normal;
    const d = a.distanceTo(b);
    const lift = 0.05 * d;
    const spread = 0.12 + d * 0.028;
    for (let i = 0; i < N; i++) {
      const j = i * 3;
      const mist = kind[i] > 0.66;
      life[i] += dt * (mist ? 1.5 : 2.7) * (0.8 + 0.4 * kind[i]);
      if (life[i] > 1) {
        life[i] %= 1;
        jit[j] = Math.random() * 2 - 1;
        jit[j + 1] = Math.random() * 2 - 1;
        jit[j + 2] = Math.random();
      }
      const t = life[i];
      const x = jit[j];
      const y = jit[j + 1];
      const z = jit[j + 2];
      if (mist) {
        const r = 0.25 + t * 1.25;
        wp[j] = b.x + x * r + n.x * t * (0.4 + z);
        wp[j + 1] = b.y + y * r * 0.7 + n.y * t * z + t * 0.35 - t * t * 1.1;
        wp[j + 2] = b.z + n.z * (0.1 + t * (0.4 + z * 1.1)) + x * y * r * 0.4;
        wa[i] = 0.2 * (1 - t) * jet.on;
        ws[i] = 0.35 + t * 0.95;
      } else {
        const w = spread * t * t;
        wp[j] = mix(a.x, b.x, t) + x * w;
        wp[j + 1] = mix(a.y, b.y, t) + Math.sin(t * Math.PI) * lift + y * w;
        wp[j + 2] = mix(a.z, b.z, t) + (z - 0.5) * w;
        wa[i] = 0.62 * jet.on;
        ws[i] = 0.09 + t * 0.17;
      }
    }
    for (const k of ["position", "a", "s"]) wg.attributes[k].needsUpdate = true;
  }

  /** Call once the set is built and nothing in it will be moved again. */
  const settle = () => fuse(scene, still);

  return {
    settle, noise, scene, U, washers, glow, man, worker, jet, pointScale, face, label, setDusk, flow, spot, clearSpots,
    tex, lap, shingle, slab, planks, brick, std, solid, box, washable, flat,
    glass, windowUnit, leaf, oak, shrub, lawn, grass, treeline, neighbour, fence, flag,
  };
}

// What a set hands back to the film.
export type SceneSet = {
  leads: Record<string, Washer>;
  update?: (t: number, wipes: Record<string, number>) => void;
};
