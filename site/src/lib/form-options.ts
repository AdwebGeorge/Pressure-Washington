// Shared option lists. Keys are stored with every submission so the form,
// the rate card (Ch. 3.2) and the contractor price list read the same values.

export type Option = { key: string; label: string; hint?: string };

export type ServiceKey =
  | "house"
  | "roof"
  | "driveway"
  | "walkway"
  | "patio"
  | "deck"
  | "fence"
  | "gutters"
  | "commercial"
  | "other";

export const serviceOptions: { key: ServiceKey; label: string; image?: string }[] = [
  { key: "house", label: "House washing", image: "/images/house-washing.jpg" },
  { key: "roof", label: "Roof cleaning", image: "/images/roof-cleaning.jpg" },
  { key: "driveway", label: "Driveway", image: "/images/driveway-cleaning.jpg" },
  { key: "walkway", label: "Walkway or sidewalk", image: "/images/patio-concrete.jpg" },
  { key: "patio", label: "Patio or pool deck", image: "/images/patio-cleaning.jpg" },
  { key: "deck", label: "Deck", image: "/images/deck-cleaning.jpg" },
  { key: "fence", label: "Fence", image: "/images/fence-cleaning.jpg" },
  { key: "gutters", label: "Gutters", image: "/images/gutter-cleaning.jpg" },
  { key: "commercial", label: "Commercial property", image: "/images/commercial.jpg" },
  { key: "other", label: "Something else" },
];

export const stories: Option[] = [
  { key: "s1", label: "1 story" },
  { key: "s2", label: "2 stories" },
  { key: "s3", label: "3 or more" },
];

export const livingArea: Option[] = [
  { key: "a1", label: "Under 1,500 sq ft" },
  { key: "a2", label: "1,500 to 2,500" },
  { key: "a3", label: "2,500 to 4,000" },
  { key: "a4", label: "Over 4,000 sq ft" },
  { key: "unsure", label: "Not sure" },
];

export const siding: Option[] = [
  { key: "vinyl", label: "Vinyl" },
  { key: "brick", label: "Brick" },
  { key: "stucco", label: "Stucco" },
  { key: "fiber_cement", label: "Hardie or fiber cement" },
  { key: "wood", label: "Wood" },
  { key: "unsure", label: "Not sure" },
];

export const roofType: Option[] = [
  { key: "shingle", label: "Shingle" },
  { key: "tile", label: "Tile" },
  { key: "metal", label: "Metal" },
  { key: "unsure", label: "Not sure" },
];

export const drivewaySize: Option[] = [
  { key: "car1", label: "1-car" },
  { key: "car2", label: "2-car" },
  { key: "car3", label: "3-car" },
  { key: "extended", label: "Extended or circular" },
];

export const flatSize: Option[] = [
  { key: "small", label: "Small", hint: "up to 200 sq ft" },
  { key: "medium", label: "Medium", hint: "200 to 400 sq ft" },
  { key: "large", label: "Large", hint: "400 to 800 sq ft" },
  { key: "larger", label: "Larger", hint: "over 800 sq ft" },
];

export const fenceLength: Option[] = [
  { key: "f1", label: "Up to 100 ft" },
  { key: "f2", label: "100 to 200 ft" },
  { key: "f3", label: "Over 200 ft" },
  { key: "unsure", label: "Not sure" },
];

export const problems: Option[] = [
  { key: "algae", label: "Green or black algae" },
  { key: "rust", label: "Rust stains" },
  { key: "oil", label: "Oil stains" },
  { key: "none", label: "None of these" },
];

export const outdoorTap: Option[] = [
  { key: "yes", label: "Yes" },
  { key: "no", label: "No" },
  { key: "unsure", label: "Not sure" },
];

export const timing: Option[] = [
  { key: "asap", label: "As soon as possible" },
  { key: "this_week", label: "This week" },
  { key: "next_week", label: "Next week" },
  { key: "flexible", label: "I'm flexible" },
];

export const propertyTypes: Option[] = [
  { key: "retail", label: "Storefront or retail" },
  { key: "apartments_hoa", label: "Apartment community or HOA" },
  { key: "office", label: "Office" },
  { key: "restaurant", label: "Restaurant" },
  { key: "parking", label: "Parking lot or garage" },
  { key: "other", label: "Other" },
];

export const commercialAreas: Option[] = [
  { key: "sidewalks", label: "Sidewalks and entries" },
  { key: "exterior", label: "Building exterior" },
  { key: "parking", label: "Parking areas" },
  { key: "dumpster", label: "Dumpster pad" },
  { key: "breezeways", label: "Breezeways and stairwells" },
  { key: "other", label: "Other" },
];

export const frequency: Option[] = [
  { key: "once", label: "One-time" },
  { key: "monthly", label: "Monthly" },
  { key: "quarterly", label: "Quarterly" },
  { key: "unsure", label: "Not sure" },
];

// Consent wording: drafts pending attorney review (quote-form spec, section 2).
export const consentService =
  "I agree to receive text messages from Pressure Washington about my quote, booking and appointment (confirmation, reminders, on-the-way and completion messages). Message frequency varies, up to about 8 messages per job. Message and data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.";

export const consentReview =
  "I also agree to receive one text from Pressure Washington after my service asking for a review. Message and data rates may apply. Reply STOP to opt out.";

export type HomeAnswers = {
  stories?: string;
  area?: string;
  siding?: string;
  roof?: string;
  driveway?: string;
  patioSize?: string;
  deckSize?: string;
  fence?: string;
  problems: string[];
  tap?: string;
};

// Answers that need a photo or satellite check before the price is fixed (Ch. 3.2).
export function needsPhotoCheck(services: ServiceKey[], a: HomeAnswers): boolean {
  return (
    services.includes("roof") ||
    services.includes("deck") ||
    services.includes("fence") ||
    a.stories === "s3" ||
    a.area === "a4" ||
    a.driveway === "extended" ||
    a.patioSize === "larger" ||
    a.problems.includes("rust") ||
    a.problems.includes("oil")
  );
}

export function labelFor(list: Option[], key?: string): string | undefined {
  return list.find((o) => o.key === key)?.label;
}
