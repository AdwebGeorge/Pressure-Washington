// The first launch area (drafts/cluster-1-launch-plan.md). `at` places each town on the 3D model:
// approximate town-centre coordinates, scaled equally in both directions, so distances between towns are true to each other.
const place = (lat: number, lon: number): [number, number] => [(lon + 95.19) * 0.87 * 145, -(lat - 29.545) * 145];

export const towns = [
  { key: "pearland", name: "Pearland", at: place(29.5636, -95.286), zips: ["77581", "77584"] },
  { key: "friendswood", name: "Friendswood", at: place(29.5294, -95.201), zips: ["77546"] },
  { key: "clear-lake", name: "Clear Lake", at: place(29.577, -95.12), zips: ["77058", "77059", "77062", "77598"] },
  { key: "league-city", name: "League City", at: place(29.5075, -95.0949), zips: ["77573"] },
];

export const townForZip = (zip: string) => towns.find((t) => t.zips.includes(zip));
export const areaServed = towns.map((t) => ({ "@type": "Place", name: `${t.name}, TX` }));
