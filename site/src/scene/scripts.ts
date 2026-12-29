import type { ServiceKey } from "@/lib/form-options";

// Where the camera and the crew member stand for every shot of every page. Units are roughly metres; the house front wall is z = 0.
type P3 = [number, number, number];
type View = [camera: P3, target: P3];
type Spot = [x: number, z: number, heading: number];

export type Shot = {
  view: View;
  phone?: View;
  man: Spot;
  phoneMan?: Spot;
  shift?: number; // slides the picture sideways to clear the copy: + moves it left
  lift?: number;
  phoneLift?: number;
  drift?: number;
  wash?: string; // surface that comes clean while this shot scrolls past
  range?: [number, number]; // how far along it is at the start and end of the shot
  dry?: boolean; // progress without water
  spray?: string; // water without progress, for soaking and rinsing
  hands?: boolean; // visitors can wash with the pointer
  idle?: { on: string; u: [number, number]; v: [number, number] };
  picker?: boolean; // the page decides what is clean
  dusk?: boolean;
};

export type FilmScript = {
  set: "front" | "back" | "shops" | "towns";
  clean?: string[];
  shots: Record<string, Shot>;
  extras?: Record<string, Shot>;
  brush?: number;
  flag?: boolean;
  ground?: number;
  panel?: boolean; // the opening copy sits on a white card because there is no clear sky behind it
};

const LEFT = -0.13; // copy on the left, picture pushed right
const RIGHT = 0.13;

const wideFront = { view: [[-1, 2.2, 29], [0.6, 3.4, 0]] as View, man: [-3.4, 9, 0.3] as Spot, shift: -0.15, lift: -0.2, phoneLift: -0.09 };

export const homeScript: FilmScript = {
  set: "front",
  shots: {
    top: { ...wideFront, hands: true, idle: { on: "siding", u: [0.3, 0.9], v: [0.35, 0.85] } },
    siding: { view: [[-2.2, 2.5, 18.5], [-1.6, 2.7, 0]], man: [-4.2, 7.6, 0.3], shift: LEFT, wash: "siding" },
    roof: { view: [[-9.5, 8.6, 14], [-1.5, 4.4, -2]], man: [-4.6, 3.7, 0.1], shift: RIGHT, wash: "roof" },
    drive: { view: [[13.5, 6.8, 19.5], [4.6, 0.4, 6.5]], phone: [[12.5, 7.4, 21], [3.4, 0.4, 6]], man: [-1.6, 8.6, 0.5], shift: LEFT, wash: "drive" },
    fence: { view: [[-12.2, 2.5, 15.5], [-12.8, 2, -1]], phone: [[-14, 2.5, 15.5], [-13.4, 2, -1]], man: [-10.6, 5.2, Math.PI - 0.3], shift: RIGHT, wash: "fence" },
    job: { view: [[2, 5.2, 29], [1, 3, 0]], man: [-2.6, 10.6, 0.25], shift: -0.17, phoneLift: 0.25, picker: true, hands: true, dusk: true },
  },
};

// One film per service: the hero, then the four steps from the service's own process list.
type Close = Pick<Shot, "view" | "phone" | "man" | "phoneMan" | "idle" | "lift" | "phoneLift" | "hands">;
function steps(set: FilmScript["set"], group: string, clean: string[], hero: Close, near: Close, plan: Partial<Shot>[], extra: Partial<FilmScript> = {}): FilmScript {
  const shots: Record<string, Shot> = {
    top: { shift: -0.2, phoneLift: -0.16, hands: true, wash: group, range: [0, 0], ...hero },
  };
  plan.forEach((s, i) => {
    shots[`step-${i + 1}`] = { shift: i % 2 ? RIGHT : LEFT, wash: group, drift: 1, ...near, ...s };
  });
  return { set, clean, shots, panel: true, ...extra };
}
const soak: Partial<Shot>[] = [
  { range: [0, 0], dry: true },
  { range: [0, 0.3] },
  { range: [0.3, 0.45], dry: true },
  { range: [0.45, 1] },
];
const scrub: Partial<Shot>[] = [
  { range: [0, 0], dry: true },
  { range: [0, 0.2] },
  { range: [0.2, 0.85] },
  { range: [0.85, 1] },
];

export const serviceScripts: Partial<Record<ServiceKey, FilmScript>> = {
  house: steps("front", "siding", ["roof", "drive", "fence", "gutter"],
    { view: [[-2, 2.2, 23], [-0.2, 3.2, 0]], man: [-3.4, 7.6, 0.3], idle: { on: "siding", u: [0.3, 0.9], v: [0.35, 0.85] } },
    { view: [[-1.6, 2.4, 17.5], [-0.8, 2.6, 0]], man: [-4.2, 7, 0.3] }, soak),
  roof: steps("front", "roof", ["siding", "drive", "fence", "gutter"],
    { view: [[-7, 7.4, 20], [-1.4, 4.6, -2]], man: [-4.4, 4.6, 0.1], idle: { on: "roof", u: [0.25, 0.8], v: [0.25, 0.8] } },
    { view: [[-8.5, 8, 15], [-1.8, 4.5, -2]], man: [-4.2, 3.7, 0.1] }, [{ range: [0, 0], dry: true }, { range: [0, 0], dry: true }, { range: [0, 0.55] }, { range: [0.55, 1] }]),
  driveway: steps("front", "drive", ["siding", "roof", "fence", "gutter"],
    { view: [[12, 5.6, 22], [4.2, 1.6, 5]], phone: [[12.5, 6.4, 24], [4.2, 1.4, 5]], man: [0, 9.4, 0.35], phoneLift: -0.05, idle: { on: "drive", u: [0.2, 0.7], v: [0.3, 0.6] } },
    { view: [[13, 6.6, 19.5], [4.6, 0.4, 6.8]], phone: [[12.5, 7.4, 21], [3.4, 0.4, 6]], man: [-1.2, 8.8, 0.5] }, scrub),
  gutters: steps("front", "gutter", ["siding", "roof", "drive", "fence"],
    { view: [[-10.2, 5, 9.4], [-3.8, 3.1, 0]], phone: [[-10, 5.6, 10.6], [-5, 3, 0]], man: [-7.6, 2.75, 0.05], hands: false, idle: { on: "gutter", u: [0.25, 0.5], v: [0.4, 0.6] } },
    { view: [[-9.8, 4.7, 7.4], [-4.2, 3, 0.3]], phone: [[-9.8, 5.4, 9], [-5.6, 3, 0.4]], man: [-7.4, 2.6, 0.05] },
    [{ range: [0, 0.9], dry: true }, { range: [0.9, 1], spray: "gutter" }, { range: [1, 1], dry: true }, { range: [1, 1], dry: true, view: [[-4, 3, 17], [-2.4, 2.4, 0]], man: [-5.4, 6.4, 0.3] }], { brush: 0.5, flag: false }),
  fence: steps("front", "fence", ["siding", "roof", "drive", "gutter"],
    { view: [[-12, 2.4, 17], [-13.4, 2.6, -1]], phone: [[-14, 2.6, 18.5], [-13.8, 2.4, -1]], man: [-10.4, 6, Math.PI - 0.3], phoneLift: -0.08, idle: { on: "fence", u: [0.25, 0.65], v: [0.3, 0.8] } },
    { view: [[-12.4, 2.3, 13.5], [-13.2, 1.8, -1]], phone: [[-14.2, 2.5, 15.5], [-13.6, 2, -1]], man: [-10.6, 4.8, Math.PI - 0.3] }, scrub),
  deck: steps("back", "deck", ["siding", "roof", "patio", "fence"],
    { view: [[1.5, 5.2, 18], [-1, 2, 1]], phone: [[-1.5, 6, 19], [-3.4, 1.8, 1]], man: [2.6, 7.4, Math.PI - 0.35], phoneMan: [1.8, 7.8, Math.PI - 0.35], phoneLift: -0.04, idle: { on: "deck", u: [0.25, 0.75], v: [0.15, 0.6] } },
    { view: [[2, 5.8, 14.2], [-1.9, 0.8, 1.6]], phone: [[-1.6, 6.6, 15], [-3.8, 0.8, 1.6]], man: [2.4, 6.9, Math.PI - 0.35], phoneMan: [0.5, 7.2, Math.PI - 0.35] }, scrub),
  patio: steps("back", "patio", ["siding", "roof", "deck", "fence"],
    { view: [[5, 4.8, 18.5], [2.6, 2, 1]], phone: [[4.4, 5.8, 20], [3.6, 1.6, 1]], man: [-0.8, 9.2, 0.35], phoneLift: -0.04, idle: { on: "patio", u: [0.2, 0.75], v: [0.2, 0.65] } },
    { view: [[8, 6, 14.5], [3.4, 0.4, 2.8]], phone: [[6.6, 7.2, 16.5], [3, 0.2, 3]], man: [-1.2, 7.6, 0.35], phoneMan: [-0.1, 7.6, 0.35] }, scrub),
};

export const softScript = steps("front", "siding", ["roof", "drive", "fence", "gutter"],
  { view: [[-3, 2.4, 21], [-1, 3.2, 0]], man: [-4.4, 7.4, 0.3], idle: { on: "siding", u: [0.3, 0.9], v: [0.35, 0.85] } },
  { view: [[-3.4, 2.4, 15.5], [-1.8, 2.4, 0]], man: [-5, 6.4, 0.3] },
  [{ range: [0, 0.35] }, { range: [0.35, 0.5], dry: true }, { range: [0.5, 1] }]);

export const commercialScript = steps("shops", "walk", [],
  { view: [[-3, 3.4, 23], [0, 3, 0]], phone: [[-3.4, 4, 25], [-3, 2.6, 0]], man: [-6.4, 6.6, 0.3], idle: { on: "walk", u: [0.4, 0.62], v: [0.2, 0.7] } },
  { view: [[-3, 3.4, 23], [0, 3, 0]], man: [-6.4, 6.6, 0.3] }, []);

export const townScript: FilmScript = {
  set: "towns",
  shots: {
    top: { view: [[1.5, 21, 39], [1.5, 0, 1]], phone: [[0.6, 34, 50], [0.6, 0, 1]], man: [3.4, 7.6, 0.2], phoneMan: [-4, 9, 0.2], shift: -0.19, lift: 0.02, phoneLift: 0.12, picker: true },
  },
  extras: {
    pearland: { view: [[-11, 5.6, 9.5], [-11.6, 0.8, -2.7]], phone: [[-12, 8, 14], [-12, 0.6, -2.4]], man: [-15.4, 1.4, 0.25], shift: -0.17, phoneLift: 0.12 },
    friendswood: { view: [[-0.4, 5.6, 14.5], [-1, 0.8, 2.3]], phone: [[-1.4, 8, 19], [-1.4, 0.6, 2.6]], man: [-4.6, 6.6, 0.25], shift: -0.17, phoneLift: 0.12 },
    "clear-lake": { view: [[9.4, 5.6, 8.2], [9.2, 0.8, -4.6]], phone: [[8.8, 8, 12.6], [8.8, 0.6, -4.2]], man: [5.4, -0.2, 0.25], shift: -0.17, phoneLift: 0.12 },
    "league-city": { view: [[12.6, 5.6, 17.6], [12.4, 0.8, 5.4]], phone: [[12, 8, 22], [12, 0.6, 5.8]], man: [8.8, 9.8, 0.25], shift: -0.17, phoneLift: 0.12 },
  },
};

// Single-screen heroes for the pages that aren't about one surface.
const still = (set: FilmScript["set"], clean: string[], top: Partial<Shot> & Pick<Shot, "view" | "man">, extra: Partial<FilmScript> = {}): FilmScript => ({
  panel: true,
  ...extra,
  set,
  clean,
  shots: { top: { shift: -0.2, phoneLift: -0.16, hands: true, ...top } },
});
export const pageScripts = {
  pricing: still("front", [], { view: [[13, 4.4, 24], [2.6, 3, 0]], phone: [[10, 5, 27], [3, 3, 0]], man: [0.4, 9.6, 0.35], phoneLift: -0.08, idle: { on: "drive", u: [0.2, 0.7], v: [0.4, 0.7] } }),
  guarantee: still("front", ["roof", "drive", "fence", "gutter"], { view: [[-3, 2, 16.5], [-1.6, 3, 0]], man: [-3.8, 7, 0.3], idle: { on: "siding", u: [0.4, 0.9], v: [0.4, 0.8] } }),
  about: still("front", ["siding", "roof", "drive", "gutter", "fence"], { view: [[-9.6, 1.5, 15], [-7.2, 3.5, 0]], phone: [[-9.4, 1.6, 17], [-7.4, 3.4, 0]], man: [-8.4, 8.4, 0.25] }),
  contact: still("front", ["siding", "roof", "drive", "gutter", "fence"], { view: [[2, 2.6, 26], [1.4, 3.4, 0]], man: [-2.4, 9.6, 0.25], dusk: true }),
  lost: still("back", ["siding", "roof", "patio", "fence"], { view: [[1.5, 5.2, 18], [-1, 2, 1]], man: [2.6, 7.4, Math.PI - 0.35], phoneMan: [1.8, 7.8, Math.PI - 0.35], idle: { on: "deck", u: [0.25, 0.75], v: [0.15, 0.6] } }),
};
