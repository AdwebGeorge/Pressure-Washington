# Page map — public site (Texas launch)

*Draft, 12/11. For George and Christian. It replaces the page list in Chapter 7.2 and turns the keyword research into one keyword target per page.*

**Read this first**

- **Volumes are US national monthly searches** from Semrush, not Texas volumes. The only local figures are for searches that name a Texas city.
- **The primary keyword per page is a judgement:** the highest-volume phrase with clear hiring intent. Nobody tested whether Google shows the same results for the phrases grouped on one page.
- **Raw data:** `research_notes/Pressure Washington site launch research/keyword_data.csv` (the original list) and `texas_city_keywords.csv` in the same folder (the Texas city pull of 12/11).

**Decisions this reflects (George, 12/11):** Texas-wide launch, a city page for every Texas city with reasonable search traffic, published at launch whether or not a contractor is enrolled there, local research to make each city page distinct, no prices shown on the site, roof cleaning and gutters on the menu, soft washing on its own page, hosting on Vercel.

---

## 1. Core pages

Eleven pages are built to rank. Titles and H1s follow the Chapter 5.6 formulas and keep main pages location-neutral (Chapter 5.4).

| # | Page | Path | Primary keyword (US monthly) | Also target |
| --- | --- | --- | --- | --- |
| 1 | Home | `/` | pressure washing near me (33,100) | pressure washing services (12,100); power washing services (27,100); pressure washing company |
| 2 | House washing | `/house-washing` | house washing (5,400) | house washing near me (5,400); house pressure washing (2,400); exterior house cleaning (2,400) |
| 3 | Roof cleaning | `/roof-cleaning` | roof cleaning (12,100) | roof cleaning near me (12,100); roof washing (6,600); roof pressure washing (6,600); soft wash roof cleaning (1,900) |
| 4 | Driveway and concrete cleaning | `/driveway-cleaning` | driveway cleaning (2,900) | driveway pressure washing (2,900); driveway cleaning near me (1,300); concrete cleaning services (1,300); sidewalk cleaning (720) |
| 5 | Patio, paver and pool deck cleaning | `/patio-cleaning` | patio cleaning (1,300) | paver cleaning (1,300); patio cleaning services (880); pool deck cleaning (590) |
| 6 | Deck cleaning | `/deck-cleaning` | deck cleaning near me (1,900) | deck cleaning (8,100, mostly do-it-yourself searches); deck pressure washing |
| 7 | Fence cleaning | `/fence-cleaning` | fence cleaning (2,400) | fence pressure washing (1,000); fence cleaning near me (260) |
| 8 | Gutter cleaning | `/gutter-cleaning` | gutter cleaning (60,500) | gutter cleaning near me (60,500); gutter cleaning service (27,100); gutter cleaning cost (3,600) |
| 9 | Soft washing | `/soft-washing` | soft washing (5,400) | soft wash (2,400); soft washing near me (1,600); soft washing services (1,300); soft wash vs pressure wash (480) |
| 10 | Commercial | `/commercial` | commercial pressure washing (8,100) | commercial power washing (2,900); commercial pressure washing services (1,600); commercial pressure washing near me (1,000) |
| 11 | How pricing works | `/pricing` | pressure washing prices (1,600) | power washing cost (1,300); cost to pressure wash house (1,300); how much does pressure washing cost (720) |

**Notes on individual pages**

- **Home:** lead with "pressure washing" and carry "power washing" in the subhead and body. "Pressure washing" leads "power washing" about 59% to 41% nationally and by more than two to one in Houston-named searches.
- **House washing and soft washing:** use the "-ing" forms in titles and H1s. "House washing" and "soft washing" each out-draw "house wash" and "soft wash".
- **Soft washing:** a method page. It explains what soft washing is, when it is used, and links to house washing and roof cleaning. The "soft wash vs pressure wash" comparison lives here as a section.
- **Deck and fence:** kept as two pages because each has its own head term and the template makes a second page cheap. Merge them if the menu treats them as one service.
- **Gutter cleaning:** the largest cluster on the list and the hardest. Cost per click is $13.79 and difficulty is 62, the highest of any large keyword. Expect this page to rank slowly.
- **Commercial:** one page with sections for storefronts, apartment communities and HOAs, parking areas, dumpster pads and restaurants. Of the 49 property-type keywords on the list, 34 have no measurable volume, so separate pages per property type are not worth building.
- **How pricing works:** the site shows no prices, so this page explains how a fixed price is set (storeys, size, surface, stains), what never changes it after the quote, and how to get the exact figure the same day. It will rank less well for cost searches than a page with numbers, because those searchers want a figure.

**Supporting pages (not built around search terms)**

| Page | Path | Purpose |
| --- | --- | --- |
| Get your price | `/get-your-price` | Quote form. See `drafts/quote-form-spec.md`. |
| Guarantee | `/guarantee` | The 7-day redo guarantee as a process, with exclusions. No Houston competitor has one. |
| About | `/about` | Name story in two sentences, the promise. |
| Contact | `/contact` | Phone, email, form, hours. |
| Privacy | `/privacy` | Needed before text-message registration. |
| Text message terms | `/sms-terms` | Needed before text-message registration. Same domain as the form. |
| Terms | `/terms` | Payment, refund and guarantee terms. |

---

## 2. Title, H1 and meta formulas with examples

| Page type | Title | H1 |
| --- | --- | --- |
| Home | Pressure Washing Services — Fixed Price, Guaranteed \| Pressure Washington | Know the price before we arrive. Guaranteed results. |
| Service | House Washing — Fixed Price, Insured Crews \| Pressure Washington | House washing — fixed price, insured crews, guaranteed. |
| City | Pressure Washing in Austin, TX \| Pressure Washington | Pressure washing in Austin — fixed price, guaranteed. |

Meta description, from Chapter 5.6: "Fixed-price [service] in [City]. Insured crews, fast scheduling, and a 7-day redo guarantee. Get your price today."

The home H1 has no keyword in it. That is the playbook's approved headline, so the keyword goes in the title, the subhead and the first paragraph instead.

---

## 3. City pages

**One page per city, not one per service per city.** Each city gets a general "pressure washing in [City]" page that lists every service. Service-by-city searches are too thin to justify more: "roof cleaning houston" has 210 searches a month and "driveway cleaning houston" has 70, against 720 for "pressure washing houston".

**Path:** `/pressure-washing-[city]-tx`, for example `/pressure-washing-austin-tx`. The "tx" form carries more searches than the bare city name in several places (Frisco, Round Rock, McKinney, The Woodlands, Conroe).

**Build from data.** City pages come from one list of cities, so adding a city is a data change and not a code change. Every city on the list is published at launch. This replaces the Chapter 7.2 rule that a city page goes live only where a contractor is enrolled. Keep a "published" switch per city anyway, so a page can come down if a city proves impossible to staff.

**Give each city page something of its own.** Pages that differ only by the city name are what Google's spam policies call doorway pages, and a statewide set of them is the main ranking risk in this plan. George has decided that local research will be done for each city page. Each page needs a few local specifics: the common siding and roof types there, local water or algae conditions, the neighbourhoods served, and real job photos and reviews from that city once they exist.

### Which cities get a page

**Rule (George, 12/11):** a page for every Texas city with reasonable search traffic for pressure washing.

**How it was measured.** About 200 Texas cities were checked in Semrush. Each city's figure adds up four phrasings: "pressure washing [city]", "pressure washing [city] tx", "power washing [city]" and "power washing [city] tx". Where the city name is shared with a bigger place or another meaning (Spring, Arlington, Richmond, Pasadena, San Marcos and others), only the two "tx" phrasings are counted. The full table is `research_notes/Pressure Washington site launch research/texas_city_demand.csv`.

**Proposed line: 50 searches a month or more, which gives 55 city pages.** Moving the line to 100 gives 37 pages; moving it to 30 gives 76.

**100 or more searches a month (37 cities). Write these first, in this order within each metro.**

| Metro | Cities (searches a month) |
| --- | --- |
| Houston area (15) | Houston (1,730), The Woodlands (660), Katy (580), Spring (530), Conroe (460), Sugar Land (360), Pearland (340), Cypress (320), League City (250), Tomball (240), Magnolia (170), Missouri City (140), Kingwood (130), Friendswood (120), Galveston (100) |
| Dallas–Fort Worth (12) | Dallas (1,020), Frisco (480), Fort Worth (380), McKinney (320), Flower Mound (280), Denton (220), Plano (210), Irving (180), Southlake (180), Arlington (180), Grapevine (140), Allen (100) |
| Austin area (4) | Austin (2,250), Round Rock (420), Cedar Park (180), Dripping Springs (110) |
| San Antonio area (2) | San Antonio (1,360), New Braunfels (140) |
| Elsewhere (4) | Corpus Christi (690), Tyler (180), El Paso (170), Lubbock (110) |

Austin has the most city-named demand in Texas, ahead of Houston. Corpus Christi is larger than any suburb.

**50 to 99 searches a month (18 cities). Published at launch under the proposed line.**

| Metro | Cities (searches a month) |
| --- | --- |
| Houston area | Clear Lake (90), Baytown (90), Humble (70) |
| Dallas–Fort Worth | Lewisville (70), Richardson (60), Rockwall (60), Granbury (50) |
| Austin area | Bee Cave (70), Georgetown (60) |
| San Antonio area | Boerne (70) |
| Elsewhere | Killeen (90), Beaumont (90), Waco (80), McAllen (70), Temple (70), Nederland (50), Orange (50), Victoria (50) |

**30 to 49 searches a month (21 cities). No page under the proposed line.**

Pflugerville, Wimberley, San Marcos, Garland, Weatherford, Azle, Mesquite, Keller, Coppell, Forney, Bellaire, Pasadena, Dickinson, Porter, Alvin, Deer Park, Richmond, Montgomery, Stone Oak, Fair Oaks Ranch, Sulphur Springs.

**Under 30, or no data:** every other city checked, including Amarillo, Midland, Odessa, Abilene, Laredo, Brownsville, College Station, Wichita Falls, San Angelo, Texarkana, Harlingen, Edinburg and Manvel.

**How far to trust these figures**

- **They rank cities; they don't forecast traffic.** These are national counts of searches that name the city. Most local searches are "near me", which can't be measured by city.
- **Small figures are rough.** Semrush reports low volumes in steps of 10, so a city at 40 and a city at 60 may not really differ.
- **Small cities were checked less fully.** Cities under 30 on the two pressure washing phrasings were not checked for the power washing phrasings.
- **Jacksonville is left out.** It returned 220, which is not believable for a town of about 14,000; the figure is probably searches meant for Jacksonville, Florida.
- **San Marcos sits at 30** because only its "tx" phrasings are counted. The bare phrase has 140 searches but is shared with San Marcos, California. It is a city of about 70,000 between Austin and San Antonio, so it may deserve a page anyway.
- **The candidate list was compiled by hand:** Texas cities of roughly 25,000 people or more, plus well-known suburbs and communities. A small place with unusual demand could have been missed.

### Service demand by metro

"Gutter cleaning [city]" draws more searches than "pressure washing [city]" in Houston, San Antonio and Dallas, and nearly as many in Austin (720 against 880).

| Search | Houston | Austin | San Antonio | Dallas |
| --- | --- | --- | --- | --- |
| gutter cleaning [city] | 1,300 | 720 | 480 | 480 |
| roof cleaning [city] | 210 | 260 | 320 | 40 |
| house washing [city] | 260 | 110 | 70 | 40 |

If any service earns its own city pages later, gutter cleaning in the four big metros is the first candidate.

---

## 4. What the list drops, and where the rest goes

- **Dropped entirely:** the fleet, equipment and vehicle table; pool cage and pool enclosure cleaning; roof moss; red clay stains; "pressure washing subcontractor near me". Together these give up about 7,270 national searches a month, 1.7% of the list.
- **Problems and occasions (57 keywords, 1,590 searches in total):** no pages. Oil, rust and algae become sections and FAQ entries on the driveway, house washing and roof pages.
- **Bids, contracts and scheduling (43 keywords, 510 searches in total):** sections on the Commercial page.
- **"Pressure cleaning":** one mention on the home page. It has about 10 searches a month for Houston.
- **Words Chapter 5.3 avoids ("cheap", "estimate", "best", "contractor"):** not targeted. They total a few thousand national searches.

**FAQ questions with real volume,** to use in place of the list's FAQ queries, which returned none:

| Question | US monthly searches | Page |
| --- | --- | --- |
| Gutter cleaning cost | 3,600 | Gutter cleaning |
| Cost to pressure wash a house | 1,300 | House washing, How pricing works |
| Roof cleaning cost | 1,000 | Roof cleaning |
| Power washing vs pressure washing | 720 | Home |
| How much does it cost to pressure wash a house | 720 | How pricing works |
| How much to pressure wash a driveway | 480 | Driveway cleaning |
| Soft wash vs pressure wash | 480 | Soft washing |

Because the site shows no prices, the cost answers explain what sets the price and point to the quote form. They carry no figures.

---

## 5. What a statewide launch changes

- **Map results stay local.** A Google Business Profile with a hidden address ranks around the address used to verify it, according to practitioner evidence. Austin, Dallas and San Antonio traffic will have to come from these city pages and from paid search, not from the map.
- **Contractor coverage.** Decided: pages publish everywhere, George sells the job, and a contractor is found afterwards. The Chapter 3 draft lists what has to hold for that to work.
- **Prices.** The rate card is built on Houston prices only.
- **Competition outside Houston was not researched.** Nobody has looked at who ranks in Austin, Dallas–Fort Worth or San Antonio.

---

## Open items

1. **Deck and fence as two pages or one?** (George)
2. **Path scheme.** (Christian) Flat paths are proposed above; change them freely before launch, not after.
3. **Where the line sits.** (George) 50 searches a month is proposed, giving 55 city pages. Confirm it, or move it.
