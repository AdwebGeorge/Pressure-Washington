// Texas cities that clear the proposed 50-searches-a-month line (drafts/page-map.md).
// City pages are not built yet: `published` stays false until each page has its local research.
// Coordinates are approximate city centres, used only to place dots on the service-areas map.

export type MetroKey = "houston" | "dfw" | "austin" | "san-antonio" | "other";

export type City = {
  name: string;
  slug: string;
  metro: MetroKey;
  lat: number;
  lon: number;
  published: boolean;
};

export const metros: { key: MetroKey; name: string; lat: number; lon: number }[] = [
  { key: "houston", name: "Houston area", lat: 29.75, lon: -95.5 },
  { key: "dfw", name: "Dallas–Fort Worth", lat: 32.9, lon: -96.95 },
  { key: "austin", name: "Austin area", lat: 30.42, lon: -97.95 },
  { key: "san-antonio", name: "San Antonio area", lat: 29.45, lon: -98.6 },
  { key: "other", name: "Across Texas", lat: 31.2, lon: -99.5 },
];

const raw: [string, MetroKey, number, number][] = [
  ["Houston", "houston", 29.76, -95.37],
  ["The Woodlands", "houston", 30.17, -95.5],
  ["Katy", "houston", 29.79, -95.82],
  ["Spring", "houston", 30.08, -95.42],
  ["Conroe", "houston", 30.31, -95.46],
  ["Sugar Land", "houston", 29.62, -95.63],
  ["Pearland", "houston", 29.56, -95.29],
  ["Cypress", "houston", 29.97, -95.69],
  ["League City", "houston", 29.51, -95.09],
  ["Tomball", "houston", 30.1, -95.62],
  ["Magnolia", "houston", 30.21, -95.75],
  ["Missouri City", "houston", 29.62, -95.54],
  ["Kingwood", "houston", 30.05, -95.19],
  ["Friendswood", "houston", 29.53, -95.2],
  ["Galveston", "houston", 29.3, -94.8],
  ["Clear Lake", "houston", 29.56, -95.1],
  ["Baytown", "houston", 29.74, -94.98],
  ["Humble", "houston", 29.99, -95.26],
  ["Dallas", "dfw", 32.78, -96.8],
  ["Frisco", "dfw", 33.15, -96.82],
  ["Fort Worth", "dfw", 32.76, -97.33],
  ["McKinney", "dfw", 33.2, -96.64],
  ["Flower Mound", "dfw", 33.01, -97.1],
  ["Denton", "dfw", 33.21, -97.13],
  ["Plano", "dfw", 33.02, -96.7],
  ["Irving", "dfw", 32.81, -96.95],
  ["Southlake", "dfw", 32.94, -97.13],
  ["Arlington", "dfw", 32.74, -97.11],
  ["Grapevine", "dfw", 32.93, -97.08],
  ["Allen", "dfw", 33.1, -96.67],
  ["Lewisville", "dfw", 33.05, -96.99],
  ["Richardson", "dfw", 32.95, -96.73],
  ["Rockwall", "dfw", 32.93, -96.46],
  ["Granbury", "dfw", 32.44, -97.79],
  ["Austin", "austin", 30.27, -97.74],
  ["Round Rock", "austin", 30.51, -97.68],
  ["Cedar Park", "austin", 30.51, -97.82],
  ["Dripping Springs", "austin", 30.19, -98.09],
  ["Bee Cave", "austin", 30.31, -97.94],
  ["Georgetown", "austin", 30.63, -97.68],
  ["San Antonio", "san-antonio", 29.42, -98.49],
  ["New Braunfels", "san-antonio", 29.7, -98.12],
  ["Boerne", "san-antonio", 29.79, -98.73],
  ["Corpus Christi", "other", 27.8, -97.4],
  ["Tyler", "other", 32.35, -95.3],
  ["El Paso", "other", 31.76, -106.49],
  ["Lubbock", "other", 33.58, -101.86],
  ["Killeen", "other", 31.12, -97.73],
  ["Beaumont", "other", 30.08, -94.13],
  ["Waco", "other", 31.55, -97.15],
  ["McAllen", "other", 26.2, -98.23],
  ["Temple", "other", 31.1, -97.34],
  ["Nederland", "other", 29.97, -93.99],
  ["Orange", "other", 30.09, -93.74],
  ["Victoria", "other", 28.81, -97.0],
];

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const cities: City[] = raw.map(([name, metro, lat, lon]) => ({
  name,
  slug: `pressure-washing-${slugify(name)}-tx`,
  metro,
  lat,
  lon,
  published: false,
}));

// Simplified Texas border as [lat, lon] pairs, clockwise from the north-west panhandle corner.
// Good enough for a stylised map; not survey-accurate.
export const texasOutline: [number, number][] = [
  [36.5, -103.04], [36.5, -100.0], [34.56, -100.0], [34.38, -99.7], [34.21, -99.21], [34.13, -98.95],
  [34.13, -98.5], [33.97, -98.1], [33.85, -97.95], [33.88, -97.6], [33.72, -97.2], [33.85, -96.9],
  [33.75, -96.6], [33.9, -96.3], [33.85, -95.95], [33.88, -95.55], [33.65, -95.2], [33.65, -94.7],
  [33.55, -94.48], [33.64, -94.04], [33.02, -94.04], [31.99, -94.04], [31.65, -93.82], [31.2, -93.6],
  [30.8, -93.56], [30.4, -93.71], [30.05, -93.7], [29.68, -93.84], [29.6, -94.05], [29.48, -94.48],
  [29.33, -94.77], [29.1, -95.1], [28.88, -95.38], [28.6, -95.98], [28.4, -96.4], [28.1, -96.9],
  [27.83, -97.05], [27.55, -97.22], [27.1, -97.38], [26.6, -97.28], [26.2, -97.18], [25.96, -97.15],
  [25.88, -97.45], [26.05, -97.8], [26.1, -98.2], [26.25, -98.6], [26.4, -99.0], [26.8, -99.25],
  [27.25, -99.45], [27.5, -99.5], [27.8, -99.75], [28.2, -100.2], [28.7, -100.5], [29.1, -100.75],
  [29.37, -100.95], [29.65, -101.3], [29.78, -101.7], [29.78, -102.3], [29.45, -102.7], [29.1, -102.95],
  [28.97, -103.2], [29.0, -103.5], [29.25, -103.8], [29.55, -104.4], [29.8, -104.55], [30.3, -104.7],
  [30.65, -104.98], [31.1, -105.55], [31.45, -106.0], [31.75, -106.45], [32.0, -106.62], [32.0, -103.06],
];
