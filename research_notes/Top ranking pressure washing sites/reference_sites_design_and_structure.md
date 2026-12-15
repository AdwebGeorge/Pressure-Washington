# Reference sites: design assets and page structures

Reviewed 11 December 2026. Five sites supplied as references; the first two were named as the best-ranking and get the most attention.

**How this was done.** Home page, sitemap and robots.txt for all five, plus a handful of inner pages for the first two (one service page, two city pages, one service-in-city page, a state hub, the cost page). Everything below comes from reading the page code, not from viewing the pages, so colours, fonts and section order are reliable but judgements about how a page *looks* are not made here. Rankings were not checked.

## 1. junkremovalveteran.com

The closest match to Pressure Washington's business: a national brand that sells the job and sends "vetted local crews". Its robots.txt hides `/admin/`, `/contractor/`, `/onboarding/`, `/claim/` and `/share/`, so the contractor side lives on the same domain behind blocked paths.

### Design assets

| Item | What it uses |
|---|---|
| Headings | Bebas Neue (tall condensed capitals) |
| Body | Inter |
| Accent | One gold, `#d4a017`, on a dark base |
| Section rhythm | Light and dark sections alternate; one subtle repeating pattern on dark bands |
| Photos | Real job photos only, square 640×640 WebP, each with a descriptive alt text |
| Icons | Inline SVG line icons (87 on the home page), no icon font |
| Header | Fixed, transparent with blur over the hero; logo, four links, vanity phone number, one button |

### Home page order (1,812 words)

1. Full-height hero: photo, H1 stating service and coverage, quote form inside the hero
2. Services (5 cards)
3. Coverage promise (3 points)
4. "Real Jobs. Real Photos." (8 job photos)
5. What we take
6. Why choose us (3 points, one of them "payment after completion")
7. Testimonials
8. ZIP code check ("Don't see your area listed?")
9. Contact and second quote form
10. Footer: quick links, top service areas, contact

The quote form appears twice and accepts photo uploads.

### URL structure (about 111,000 URLs)

| Type | Pattern | Count |
|---|---|---|
| Service | `/services/[service]` | about 55 |
| City | `/service-areas/[city-st]` | 30,673 |
| Service in city | `/services/[service]/[city-st]` | 69,276 |
| State hub | `/service-areas/state/[state]` | 51 |

Sitemap is split into a core file and three place files.

### Page templates

**Service page** (1,112 words): H1 → quote form → common situations → what sets us apart (3) → why choose → what we remove → process (4 steps) → pricing → FAQ (6) → cities served → closing call to action. Schema: Service, Offer, BreadcrumbList, FAQPage.

**City page.** Same skeleton everywhere, with two blocks that change:

- **"Our closest recent jobs to [city]"**: real jobs near that city.
- **A local facts block**, present for Houston and absent for Krum (population about 6,000). Houston's runs to roughly 5,000 characters: the city's bulk pickup schedule, local rules, statewide rules, drop-off sites, where to donate. This is why Houston's page is 2,964 words and Krum's is 1,707.

The list of services shown also varies by city (Houston lists hurricane debris cleanup; Krum does not), and each page links to nearby cities.

**Service-in-city page** (1,317 words): the service page with the city name inserted, city-specific FAQ questions, nearest recent jobs, other services in that city, and the same service in nearby cities.

**State hub** (3,530 words, 1,918 links): largest cities first, then every community grouped under its county.

## 2. wreckingbelledemolition.com

One local company (Tempe, Arizona) with a strong personality. Next.js on Vercel, the same stack planned for Pressure Washington.

### Design assets

| Item | What it uses |
|---|---|
| Headings | Archivo, a variable font used at several widths and weights |
| Accent type | Instrument Serif italic, for the odd emphasised word |
| Palette | Three named colours: ink (`#16110f`), bone, blush |
| Hero | Full-height, dark, background video |
| Texture | Film-grain overlay on the quote section |
| Voice | Short headings with attitude: three-beat lines, plain words, a joke in the H1 |

### Home page order (935 words)

1. Sticky header: Services, Service Areas, Pricing, About, FAQ, Work With Us, phone, Free Quote
2. Dark video hero with H1
3. Thin accent strip
4. Services (6 image cards, link to all 17)
5. Why us
6. Process
7. Where we work
8. Recent projects
9. FAQ (3 questions)
10. Quote form
11. Footer listing every service

One form: name, phone, email, service, city, address, details, photo upload, hidden spam trap.

### URL structure (367 URLs)

| Type | Pattern | Count |
|---|---|---|
| Service | `/services/[service]` | 18 |
| City | `/areas/[city-az]` | 19 |
| Service in city | `/areas/[city-az]/[service]` | about 320 |
| Other | `/demolition-cost`, `/faq`, `/about`, `/work-with-us`, `/contact` | |

### Page templates

**Service page** (966 words): H1 → what's included → how it works → this service by city → FAQ → often booked together → quote form. Seven sections, no padding.

**City page** (1,019 words): H1 → "Local demo, local knowledge" → services in the city → how a job works there → FAQ → quote form. Mesa and Chandler share 43 of about 60 sentences word for word, so roughly 70% of each city page is shared text and 30% is local.

**Service-in-city page** (860 words): H1 → the service for that city's homes → what's included → FAQ → more services in the city → quote form.

**Cost page** (1,208 words): "the five things that set the price" → cost factors by service → how to get an accurate quote → FAQ → quote form. **It contains no dollar figures at all.**

**Schema**: one business block (address, coordinates, hours, 19 served cities) on every page, plus Service and FAQPage where relevant.

## 3. The other three (design reference only)

| Site | What it is | Worth noting |
|---|---|---|
| popularthrift.com | Online thrift shop, set to noindex | Custom wordmark image as the logo; near-black theme; four sections only; shouty two- and three-word headings |
| luvlifejourneysfoundation.com | Nonprofit, League City, TX | Mega menu where every link carries a one-line description; a "pick your path" block of four cards that routes each kind of visitor; one colour ramp (a green scale) used for everything; sitemap split by content type |
| 3d-air.vercel.app | HVAC mockup, set to noindex | Scroll-driven sections with video; fixed bottom bar on phones with Call / Text / Free Estimate; five-field estimate form; H1 that names the town and the star rating; city page path `/ac-repair-manvel-tx` |

## 4. What the five have in common

- **Two typefaces, one of them with character.** A distinctive heading face over a plain body face, on every site.
- **A dark base with one accent colour.** None uses more than one strong accent.
- **Full-height hero with the main action inside it** (form or button), and the same action repeated at the bottom.
- **Headings written as short plain statements**, not keyword strings. The keyword goes in the title tag and the H1; the H2s carry the voice.
- **Real photos or video, no stock.**
- **Services → proof → process → area → FAQ → form** is the home page order on both ranking sites.
- **Every service page links to its cities and every city page links to its services.**

## 5. What to carry into Pressure Washington

| Take | From | Note for this build |
|---|---|---|
| Home page order: hero with action → services → proof → process → area → FAQ → form | Both | Matches the quote-form spec; put the first form step in the hero |
| Condensed capital heading face over a plain body face | Junk Removal Veterans | Suits navy / red / white; red as the single accent, navy as the dark base |
| Job-photo grid with descriptive alt text | Junk Removal Veterans | Needs contractor before/after photos from day one, since stock and team photos are ruled out |
| "Closest recent jobs to [city]" block | Junk Removal Veterans | The strongest source of city-page variety, and it fills itself once jobs are logged in the dashboard |
| Local facts block on city pages | Junk Removal Veterans | Pressure washing equivalents: water restrictions, HOA rules, local surface problems (red clay, hard water, algae on north sides), housing age |
| Cost page built on price factors, no figures | Wrecking Belle | A working model for `/pricing` under the no-prices decision |
| "This service by city" and "often booked together" blocks on service pages | Wrecking Belle | Cheap internal linking; "booked together" also sells the bundle |
| Fixed bottom bar on phones: Call / Text / Get a price | 3-D Air | Fits a text-first booking flow |
| Nav links with one-line descriptions | Luv Life | Useful for the services menu (10 items) |
| Hidden spam-trap field, photo upload in the form | Both | Already in the quote-form spec |
| Blocked dashboard paths in robots.txt | Junk Removal Veterans | Same pattern for the contractor dashboard |

### What not to copy

- **The scale of Junk Removal Veterans' place pages.** About 100,000 pages made by inserting a city name is the pattern Google's doorway-page policy describes. Whatever it is doing for that site today, it is the riskiest thing on this list. The 55-page plan with real local content sits well short of it.
- **The service-by-city matrix.** At 9 services × 55 cities it would add about 500 pages. Service-plus-city searches are thin even in the biggest metro ("roof cleaning houston" 210 a month and "driveway cleaning houston" 70, against 720 for "pressure washing houston"), so start with one page per city and add service-in-city pages only where the data shows demand. Gutter cleaning in the four big metros is the first candidate.
- **70% shared text on city pages.** Wrecking Belle's ratio works for 19 cities in one metro. Across 55 cities statewide, aim for more local text than that.
- **A business address in schema.** Both ranking sites use one. Pressure Washington has no public premises, so the earlier recommendation stands: Organization, Service, BreadcrumbList and WebSite.
- **"Free estimate" wording.** Used on three of the five; "estimate" is on the brand's avoid list.
