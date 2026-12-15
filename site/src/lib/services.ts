import {
  drivewaySize,
  fenceLength,
  flatSize,
  livingArea,
  roofType,
  stories,
  type Option,
  type ServiceKey,
} from "./form-options";

export type ScopeQuestion = { param: string; label: string; options: Option[] };

export type Service = {
  slug: string;
  formKey: ServiceKey;
  name: string;
  navBlurb: string;
  title: string;
  metaDescription: string;
  h1: string;
  lead: string;
  image: string;
  imageAlt: string;
  secondImage?: { src: string; alt: string; caption: string };
  intro: string[];
  included: string[];
  notIncluded: string[];
  surfaces: { name: string; note: string }[];
  scope: {
    intro: string;
    questions: ScopeQuestion[];
    photoWhen: { param: string; keys: string[] }[];
    alwaysPhoto?: string;
    setBy: string[];
  };
  process: { title: string; body: string }[];
  problems?: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

const stainOptions: Option[] = [
  { key: "", label: "No stains" },
  { key: "oil", label: "Oil stains" },
  { key: "rust", label: "Rust stains" },
  { key: "oil,rust", label: "Both" },
];

export const services: Service[] = [
  {
    slug: "house-washing",
    formKey: "house",
    name: "House washing",
    navBlurb: "Soft wash for siding, brick and stucco. Eaves and soffits included.",
    title: "House Washing: Fixed Price, Insured Crews | Pressure Washington",
    metaDescription:
      "Fixed-price house washing. A low-pressure soft wash for vinyl, brick, stucco and Hardie, with eaves and soffits included. Insured crews and a 7-day redo guarantee. Get your price today.",
    h1: "House washing: fixed price, insured crews, guaranteed.",
    lead: "Green streaks, black algae and years of humidity come off without blasting your siding. Tell us your stories and size, get a fixed price today, and pick your day.",
    image: "/images/house-washing.jpg",
    imageAlt: "Two-story home with light siding, dormer windows and a covered front porch",
    secondImage: {
      src: "/images/guarantee.jpg",
      alt: "Single-story home with green siding and a stone front",
      caption: "Every exterior wall, eaves and soffits included.",
    },
    intro: [
      "We wash houses with a soft wash: low pressure, a cleaning solution matched to your siding, time for it to work, then a full rinse. It cleans as well as high pressure without forcing water behind siding or wearing down brick and stucco.",
      "Before anything is sprayed, the crew wets down your plants and covers the sensitive ones. Eaves and soffits are part of every house wash, not an extra.",
    ],
    included: [
      "Low-pressure soft wash of every exterior wall",
      "Eaves and soffits",
      "A cleaning solution matched to your siding",
      "Time to work, then a full rinse",
      "Plants wetted down first, sensitive ones covered",
    ],
    notIncluded: ["Windows and screens", "Gutter clean-out", "Detached structures", "Fences", "Decks"],
    surfaces: [
      { name: "Vinyl", note: "Soft wash" },
      { name: "Brick", note: "Soft wash" },
      { name: "Stucco", note: "Soft wash" },
      { name: "Hardie and fiber cement", note: "Soft wash" },
      { name: "Painted wood", note: "Soft wash" },
      { name: "Stone", note: "Soft wash" },
    ],
    scope: {
      intro: "Two answers set the price of a house wash. Pick yours to see what happens next.",
      questions: [
        { param: "stories", label: "How many stories?", options: stories },
        { param: "area", label: "Roughly how big is the home?", options: livingArea },
      ],
      photoWhen: [
        { param: "stories", keys: ["s3"] },
        { param: "area", keys: ["a4"] },
      ],
      setBy: ["Stories", "Living area", "Siding type"],
    },
    process: [
      { title: "Prep", body: "The crew checks windows are shut, wets down your plants and covers the sensitive ones." },
      { title: "Apply", body: "A cleaning solution goes on at low pressure, matched to vinyl, brick, stucco or Hardie." },
      { title: "Dwell", body: "It sits long enough to break down algae, mildew and dirt. No scrubbing, no blasting." },
      { title: "Rinse", body: "Every wall is rinsed top to bottom, then your plants get a second rinse." },
    ],
    problems: [
      { title: "Green algae", body: "Usually worst on the shady side of the house and under trees." },
      { title: "Black streaks", body: "Runoff stains under gutters, eaves and window sills." },
      { title: "Dirt and pollen", body: "The dull film that builds up on every side over a year or two." },
    ],
    faqs: [
      {
        q: "How much does it cost to pressure wash a house?",
        a: "It depends on two things: how many stories your home has and its living area. We quote a fixed price from those on the phone, the same day you ask, and it doesn't change when the crew arrives. Homes of three or more stories or over 4,000 sq ft get a quick photo check first.",
      },
      {
        q: "Will a house wash damage my siding?",
        a: "We don't use high pressure on siding. A soft wash uses low pressure and a cleaning solution, so it doesn't force water behind vinyl or wear down brick and stucco.",
      },
      {
        q: "Do I need to be home?",
        a: "No. Close your windows, move cars off the driveway, put away patio items and leave an outdoor tap working. The crew texts when they're on the way, and we send photos when they're done.",
      },
      { q: "How long does a house wash take?", a: "A few hours for most homes." },
      {
        q: "How often should a house be washed?",
        a: "Every one to two years for most homes. Shady sides and homes under trees may need it sooner.",
      },
    ],
    related: ["roof-cleaning", "driveway-cleaning", "gutter-cleaning"],
  },
  {
    slug: "roof-cleaning",
    formKey: "roof",
    name: "Roof cleaning",
    navBlurb: "Soft wash only. Black streaks and algae off, granules left on.",
    title: "Roof Cleaning: Fixed Price, Insured Crews | Pressure Washington",
    metaDescription:
      "Fixed-price roof cleaning with a soft wash, never high pressure. Black streaks and algae removed from shingle, tile and metal roofs. Insured crews, 7-day redo guarantee. Get your price today.",
    h1: "Roof cleaning: fixed price, insured crews, guaranteed.",
    lead: "Those black streaks are algae, and they come off without a pressure washer. We soft wash roofs only, so your shingles keep their protective granules.",
    image: "/images/roof-cleaning.jpg",
    imageAlt: "Crew member soft washing a roof, seen from above",
    secondImage: {
      src: "/images/soft-washing.jpg",
      alt: "Single-story home with blue siding and a dark shingle roof",
      caption: "Shingle roofs are standard. Tile and metal are priced after photos.",
    },
    intro: [
      "High pressure strips the granules that protect a shingle roof. We use a soft wash instead: a cleaning solution applied at low pressure that kills the algae causing the streaks, followed by a gentle rinse.",
      "Every roof gets a satellite or photo check before the price is fixed, so the price already accounts for pitch, height and roof type. Nothing gets added on the day.",
    ],
    included: [
      "Soft wash of every roof plane",
      "Treatment of black streaks and algae",
      "Low-pressure rinse",
      "Plants below wetted down and covered",
      "Runoff rinsed from walls and walkways below",
    ],
    notIncluded: ["Roof repairs or replacing shingles", "Gutter clean-out, unless you add it", "High-pressure washing of any kind"],
    surfaces: [
      { name: "Asphalt shingle", note: "Standard" },
      { name: "Tile", note: "Priced after photos" },
      { name: "Metal", note: "Priced after photos" },
    ],
    scope: {
      intro: "Roof prices are set by height and roof type. Every roof gets a quick check before the price is fixed.",
      questions: [
        { param: "stories", label: "How many stories?", options: stories },
        { param: "roof", label: "What kind of roof?", options: roofType },
      ],
      photoWhen: [],
      alwaysPhoto: "Every roof gets a quick satellite or photo check before the price is fixed. Most are done while you're on the phone.",
      setBy: ["Stories", "Roof type", "Roof size and pitch"],
    },
    process: [
      { title: "Check", body: "We look at your roof on satellite imagery or from your photos before quoting." },
      { title: "Protect", body: "Plants below are wetted down and covered before anything goes on the roof." },
      { title: "Soft wash", body: "A cleaning solution is applied at low pressure to kill the algae, not blast it." },
      { title: "Rinse", body: "A gentle rinse, then walls and walkways below are rinsed of runoff." },
    ],
    problems: [
      { title: "Black streaks", body: "Most dark streaks on a roof are algae. A soft wash kills it instead of moving it around." },
      { title: "Green growth", body: "Algae and moss on shaded slopes and under overhanging trees." },
    ],
    faqs: [
      {
        q: "How much does roof cleaning cost?",
        a: "Roof prices are set by stories, roof type and size. We check your roof on satellite imagery or from a few photos, then quote a fixed price the same day.",
      },
      {
        q: "Do you pressure wash roofs?",
        a: "No. High pressure strips the granules off shingles and shortens the life of the roof. We soft wash every roof.",
      },
      {
        q: "What are the black streaks on my roof?",
        a: "Usually algae. It spreads across shaded slopes and darkens over time. A soft wash kills it rather than just stripping the surface.",
      },
      { q: "Do you clean tile and metal roofs?", a: "Yes. Tile and metal roofs are priced after we see photos." },
      {
        q: "Will roof cleaning hurt my plants?",
        a: "The crew wets down plants before and after the wash and covers the sensitive ones.",
      },
    ],
    related: ["house-washing", "gutter-cleaning", "driveway-cleaning"],
  },
  {
    slug: "driveway-cleaning",
    formKey: "driveway",
    name: "Driveway and concrete",
    navBlurb: "Driveways, walkways, sidewalks, steps and porches. Stains pre-treated.",
    title: "Driveway Cleaning: Fixed Price, Insured Crews | Pressure Washington",
    metaDescription:
      "Fixed-price driveway and concrete cleaning. Driveways, walkways, sidewalks, steps and porches pressure washed, stains pre-treated. Insured crews, 7-day redo guarantee. Get your price today.",
    h1: "Driveway cleaning: fixed price, insured crews, guaranteed.",
    lead: "Tire marks, mildew and years of dirt come up in an afternoon. Tell us how many cars your driveway fits and get a fixed price today.",
    image: "/images/driveway-cleaning.jpg",
    imageAlt: "Two-car garage with a wide concrete driveway and a palm tree",
    secondImage: {
      src: "/images/patio-concrete.jpg",
      alt: "Concrete patio with two outdoor chairs",
      caption: "Add walkways, sidewalks, front steps and porches to the same visit.",
    },
    intro: [
      "Concrete is the one surface we clean at full pressure. Crews pre-treat stains, pressure wash the whole surface edge to edge, then rinse everything down.",
      "Walkways, sidewalks, front steps and porches can go on the same visit and the same fixed price.",
    ],
    included: [
      "Pressure wash of the full driveway",
      "Pre-treatment of stains",
      "Walkways and sidewalks, when added",
      "Front steps and porches, when added",
      "Rinse-down when finished",
    ],
    notIncluded: ["Sealing or coating", "Asphalt driveways", "Concrete repairs"],
    surfaces: [
      { name: "Concrete driveways", note: "Full pressure" },
      { name: "Walkways and sidewalks", note: "Full pressure" },
      { name: "Steps and porches", note: "Full pressure" },
      { name: "Stamped or colored concrete", note: "Reduced pressure" },
    ],
    scope: {
      intro: "Driveway prices are set by size. Stains are treated as an add-on, priced from photos.",
      questions: [
        { param: "driveway", label: "How many cars does it fit?", options: drivewaySize },
        { param: "problems", label: "Any stains?", options: stainOptions },
      ],
      photoWhen: [
        { param: "driveway", keys: ["extended"] },
        { param: "problems", keys: ["oil", "rust", "oil,rust"] },
      ],
      setBy: ["Driveway size", "Walkways and extras added", "Stain treatment, if any"],
    },
    process: [
      { title: "Clear", body: "Cars and anything on the driveway are moved before the crew starts." },
      { title: "Pre-treat", body: "Stains get a treatment first, so the wash lifts as much as possible." },
      { title: "Wash", body: "The whole surface is pressure washed edge to edge." },
      { title: "Rinse", body: "Everything is rinsed down, including the edges along lawns and beds." },
    ],
    problems: [
      { title: "Oil stains", body: "Treated as an add-on. Old stains soak into the concrete and may not fully lift." },
      { title: "Rust stains", body: "From sprinklers, furniture and fertilizer. Treated as an add-on, priced from photos." },
      { title: "Mildew and dirt", body: "The dark film that builds up in shade and along edges." },
    ],
    faqs: [
      {
        q: "How much does it cost to pressure wash a driveway?",
        a: "Driveway prices are set by size: 1-car, 2-car, 3-car, or extended and circular. We quote a fixed price on the phone. Extended driveways and stain treatment are priced from a satellite check or a photo.",
      },
      {
        q: "Can you get oil stains out?",
        a: "We treat oil and rust stains as an add-on. Some stains are in the concrete itself, so we always tell you upfront when a stain may not fully lift.",
      },
      { q: "Do you clean sidewalks and walkways?", a: "Yes. Add them to a driveway clean and they go on the same visit and the same fixed price." },
      { q: "Do you seal driveways?", a: "Not at the moment. We clean them." },
    ],
    related: ["patio-cleaning", "house-washing", "fence-cleaning"],
  },
  {
    slug: "patio-cleaning",
    formKey: "patio",
    name: "Patio and pool deck",
    navBlurb: "Pavers, stone and pool decks, cleaned at reduced pressure.",
    title: "Patio, Paver & Pool Deck Cleaning: Fixed Price | Pressure Washington",
    metaDescription:
      "Fixed-price patio, paver and pool deck cleaning at reduced pressure for pavers and natural stone. Insured crews and a 7-day redo guarantee. Get your price today.",
    h1: "Patio and pool deck cleaning: fixed price, insured crews, guaranteed.",
    lead: "Slippery algae, dark joints and faded pavers, cleaned at the right pressure for the surface. Pick a size and get a fixed price today.",
    image: "/images/patio-cleaning.jpg",
    imageAlt: "Backyard pool with a paver deck and lounge chairs",
    secondImage: {
      src: "/images/patio-concrete.jpg",
      alt: "Concrete patio with two outdoor chairs at dusk",
      caption: "Concrete patios, pavers, natural stone and pool decks.",
    },
    intro: [
      "Pavers, natural stone and pool decks don't get full pressure. Crews clean them at reduced pressure, which keeps soft stone intact and means less joint sand washes out, then rinse everything away from the pool.",
      "Move patio furniture and planters before the crew arrives and they can clean every inch.",
    ],
    included: [
      "Patio, paver or pool deck surface",
      "Reduced pressure for pavers and natural stone",
      "Pre-treatment of algae and stains",
      "Rinse directed away from the pool and planters",
    ],
    notIncluded: ["Re-sanding paver joints", "Sealing", "Cleaning the pool itself"],
    surfaces: [
      { name: "Concrete patios", note: "Full pressure" },
      { name: "Pavers", note: "Reduced pressure" },
      { name: "Natural stone", note: "Reduced pressure" },
      { name: "Pool decks", note: "Reduced pressure" },
    ],
    scope: {
      intro: "Patio prices are set by size. Pick the closest one.",
      questions: [{ param: "patioSize", label: "How big is the area?", options: flatSize }],
      photoWhen: [{ param: "patioSize", keys: ["larger"] }],
      setBy: ["Size of the area", "Surface type"],
    },
    process: [
      { title: "Clear", body: "Furniture and planters are moved off the surface before the crew starts." },
      { title: "Pre-treat", body: "Algae and stains get a treatment so the wash lifts them at lower pressure." },
      { title: "Wash", body: "Reduced pressure for pavers and stone, full pressure for plain concrete." },
      { title: "Rinse", body: "Everything is rinsed away from the pool and the beds." },
    ],
    problems: [
      { title: "Slippery algae", body: "The green film that makes pool decks and shaded patios slick." },
      { title: "Dark joints", body: "Dirt and growth between pavers that makes the whole patio look darker." },
    ],
    faqs: [
      {
        q: "How much does patio cleaning cost?",
        a: "Patio and pool deck prices are set by size: small, medium, large or larger. We quote a fixed price on the phone; larger areas get a quick photo check first.",
      },
      {
        q: "Will you wash the sand out of my pavers?",
        a: "Reduced pressure keeps joint sand loss low, but some loose sand can wash out. Re-sanding isn't included.",
      },
      { q: "Is it safe around the pool?", a: "Crews rinse away from the pool and keep cleaning solution out of the water." },
      { q: "Do I need to move my furniture?", a: "Yes, please. Put away patio items before the crew arrives so they can clean the whole surface." },
    ],
    related: ["deck-cleaning", "driveway-cleaning", "fence-cleaning"],
  },
  {
    slug: "deck-cleaning",
    formKey: "deck",
    name: "Deck cleaning",
    navBlurb: "Wood and composite decks. Cleaning only, no staining.",
    title: "Deck Cleaning: Fixed Price, Insured Crews | Pressure Washington",
    metaDescription:
      "Fixed-price deck cleaning for wood and composite decks, at reduced pressure that won't raise the grain. Insured crews and a 7-day redo guarantee. Get your price today.",
    h1: "Deck cleaning: fixed price, insured crews, guaranteed.",
    lead: "Grey boards, green film and slippery steps, cleaned at a pressure that won't raise or splinter the wood. Send a photo and get a fixed price today.",
    image: "/images/deck-cleaning.jpg",
    imageAlt: "Wooden deck with an outdoor table and chairs",
    secondImage: {
      src: "/images/deck-boards.jpg",
      alt: "Close-up of weathered wooden deck boards",
      caption: "Reduced pressure for wood, a cleaner suited to the boards.",
    },
    intro: [
      "Wood is soft. Too much pressure furs the grain and leaves marks you can see from the house. Crews clean decks at reduced pressure with a cleaner suited to wood or composite, then rinse.",
      "We clean decks; we don't stain or seal them. If you're staining next, a clean deck is the right place to start.",
    ],
    included: [
      "Deck boards, steps and railings",
      "Reduced pressure suited to wood or composite",
      "Algae and mildew treatment",
      "Full rinse",
    ],
    notIncluded: ["Staining or sealing", "Board repairs", "Cleaning under the deck"],
    surfaces: [
      { name: "Pressure-treated wood", note: "Reduced pressure" },
      { name: "Cedar and redwood", note: "Reduced pressure" },
      { name: "Composite", note: "Reduced pressure" },
    ],
    scope: {
      intro: "Deck prices are set by size, and every deck gets a quick photo check.",
      questions: [{ param: "deckSize", label: "How big is the deck?", options: flatSize }],
      photoWhen: [],
      alwaysPhoto: "Every deck gets a quick photo check before the price is fixed, so the price fits the boards, the railings and the steps.",
      setBy: ["Deck size", "Railings and steps", "Wood or composite"],
    },
    process: [
      { title: "Clear", body: "Furniture and grills come off the deck before the crew starts." },
      { title: "Treat", body: "A cleaner suited to the boards goes on to loosen algae, mildew and grey." },
      { title: "Wash", body: "Reduced pressure, following the grain, so the wood isn't marked." },
      { title: "Rinse", body: "Boards, steps and railings rinsed clean and left to dry." },
    ],
    faqs: [
      {
        q: "How much does deck cleaning cost?",
        a: "Deck prices are set by size, railings and steps. Send a photo with your request and we'll quote a fixed price the same day.",
      },
      {
        q: "Will pressure washing damage my deck?",
        a: "Too much pressure can. We clean decks at reduced pressure, following the grain, so the wood isn't furred or marked.",
      },
      { q: "Do you stain or seal decks?", a: "No. We clean them, which is the step that should come before staining." },
      { q: "Can you clean composite decking?", a: "Yes. Composite is cleaned at reduced pressure with a cleaner suited to it." },
    ],
    related: ["fence-cleaning", "patio-cleaning", "house-washing"],
  },
  {
    slug: "fence-cleaning",
    formKey: "fence",
    name: "Fence cleaning",
    navBlurb: "Wood and vinyl fences. Cleaning only, no staining.",
    title: "Fence Cleaning: Fixed Price, Insured Crews | Pressure Washington",
    metaDescription:
      "Fixed-price fence cleaning for wood and vinyl fences. Reduced pressure on wood, soft wash on vinyl. Insured crews and a 7-day redo guarantee. Get your price today.",
    h1: "Fence cleaning: fixed price, insured crews, guaranteed.",
    lead: "Grey wood and green vinyl, bright again. Tell us roughly how long your fence is and get a fixed price today.",
    image: "/images/fence-cleaning.jpg",
    imageAlt: "Wooden privacy fence boards with a climbing vine",
    secondImage: {
      src: "/images/fence-weathered.jpg",
      alt: "Weathered wooden fence boards with ivy",
      caption: "One face is standard. Both faces are priced after photos.",
    },
    intro: [
      "Crews clean wood fences at reduced pressure so the boards don't fur or splinter, and soft wash vinyl. Your side of the fence is standard; both faces or very long runs are priced after photos.",
      "We clean fences; we don't stain or seal them.",
    ],
    included: [
      "Your side of the fence, top to bottom",
      "Reduced pressure on wood, soft wash on vinyl",
      "Algae and mildew treatment",
      "Gates on the run",
    ],
    notIncluded: ["Staining or sealing", "Repairs to boards or posts", "The far face, unless you book both"],
    surfaces: [
      { name: "Wood privacy fences", note: "Reduced pressure" },
      { name: "Vinyl", note: "Soft wash" },
      { name: "Picket and ranch rail", note: "Reduced pressure" },
    ],
    scope: {
      intro: "Fence prices are set by length and how many faces you want cleaned.",
      questions: [{ param: "fence", label: "Roughly how long is the fence?", options: fenceLength }],
      photoWhen: [],
      alwaysPhoto: "Every fence gets a quick photo or satellite check before the price is fixed.",
      setBy: ["Fence length", "One face or both", "Wood or vinyl"],
    },
    process: [
      { title: "Check", body: "We measure the run on satellite imagery or from your photos." },
      { title: "Treat", body: "Algae and mildew get a treatment so the boards clean at lower pressure." },
      { title: "Wash", body: "Reduced pressure on wood, soft wash on vinyl, board by board." },
      { title: "Rinse", body: "The fence and the ground along it are rinsed down." },
    ],
    faqs: [
      {
        q: "How much does fence cleaning cost?",
        a: "Fence prices are set by length and whether you want one face or both. We check the run on satellite imagery or from photos and quote a fixed price the same day.",
      },
      { q: "Do you clean both sides?", a: "Your side is standard. We can clean both faces if you have access to the far side; that's priced after photos." },
      { q: "Do you stain fences?", a: "No. We clean them." },
      { q: "Can you clean vinyl fences?", a: "Yes. Vinyl gets a soft wash." },
    ],
    related: ["deck-cleaning", "house-washing", "driveway-cleaning"],
  },
  {
    // Open item (Ch. 3, item 1): this page assumes "gutters" means clean-out,
    // with exterior brightening as a possible add-on. Change the copy if that changes.
    slug: "gutter-cleaning",
    formKey: "gutters",
    name: "Gutter cleaning",
    navBlurb: "Gutter and downspout clean-out, priced by stories.",
    title: "Gutter Cleaning: Fixed Price, Insured Crews | Pressure Washington",
    metaDescription:
      "Fixed-price gutter cleaning. Every run cleared and downspouts flushed, priced by stories and quoted the same day. Insured crews and a 7-day redo guarantee. Get your price today.",
    h1: "Gutter cleaning: fixed price, insured crews, guaranteed.",
    lead: "Leaves, seeds and sludge out of every gutter, and the downspouts flushed. Priced by stories and quoted the same day.",
    image: "/images/gutter-cleaning.jpg",
    imageAlt: "Close-up of a roof gutter and downspout outlet",
    secondImage: {
      src: "/images/gutter-eave.jpg",
      alt: "White gutter along a red-painted eave against a blue sky",
      caption: "Every run cleared, every downspout checked.",
    },
    intro: [
      "Clogged gutters overflow down your walls and into your beds. Crews clear every gutter run, flush each downspout to check it drains, and clean up below when they're done.",
      "Book it with a roof clean or a house wash and it's done on the same visit.",
    ],
    included: ["Every gutter run cleared", "Downspouts flushed and checked", "Clean-up of debris below"],
    notIncluded: ["Gutter repairs or re-hanging", "Gutter guards", "Brightening the outside faces of the gutters"],
    surfaces: [
      { name: "Seamless aluminum", note: "Standard" },
      { name: "Vinyl", note: "Standard" },
      { name: "Gutters with guards", note: "Ask us" },
    ],
    scope: {
      intro: "Gutter prices are set by how high the gutters are.",
      questions: [{ param: "stories", label: "How many stories?", options: stories }],
      photoWhen: [{ param: "stories", keys: ["s3"] }],
      setBy: ["Stories", "Length of the runs"],
    },
    process: [
      { title: "Clear", body: "Leaves, seeds and sludge are cleared from every run." },
      { title: "Flush", body: "Each downspout is flushed to check the water runs freely." },
      { title: "Check", body: "Anything loose or sagging is noted and photographed for you." },
      { title: "Clean up", body: "Debris that falls below is cleaned up before the crew leaves." },
    ],
    faqs: [
      {
        q: "How much does gutter cleaning cost?",
        a: "Gutter prices are set by stories and the length of the runs. We quote a fixed price on the phone, the same day. Three-story homes get a quick photo check first.",
      },
      { q: "How often should gutters be cleaned?", a: "At least once a year, and twice if trees hang over the roof." },
      { q: "Do you clean the downspouts?", a: "Yes. Every downspout is flushed to check it drains." },
      { q: "Can you clean gutters on a three-story home?", a: "Yes. Three-story homes are priced after a quick photo check." },
    ],
    related: ["roof-cleaning", "house-washing", "driveway-cleaning"],
  },
];

export function getService(slug: string): Service {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service ${slug}`);
  return s;
}

// Navigation list, including the method and commercial pages.
export const navServices = [
  ...services.map((s) => ({ href: `/${s.slug}`, name: s.name, blurb: s.navBlurb, image: s.image })),
  {
    href: "/soft-washing",
    name: "Soft washing",
    blurb: "How we clean siding and roofs without high pressure.",
    image: "/images/soft-washing.jpg",
  },
];
