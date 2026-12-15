# Location-page systems: how home-service brands build city pages that rank at scale without being treated as doorway pages (as of 11 December 2026)

**How to read these notes**

- **Page comparisons are my own measurements.** I downloaded each brand's live HTML on 11 Dec 2026 and compared two sibling pages per brand. "Differs" means the share of visible words on page A that are not part of any 4-word sequence also found on page B, after replacing city names with a placeholder. It counts navigation and footer text, and it measures textual difference, not local usefulness. Where the difference is re-worded generic copy, I say so.
- **Semrush figures are modelled estimates** (US database, December 2026 snapshot, no history). Small numbers are noisy. Semrush units used: **1,280 of 1,500** (128 rows at 10 units). The account balance fell by about 3,300 units over the same period, which includes other researchers' calls.
- **Practitioner claims are marked as opinion** unless a test or data set is named.
- **Not read in full:** the Search Engine Land article on the October 2022 spam update (HTTP 403) and Angi's city pages (HTTP 403).

---

## 1. What do Google's policies and staff say about doorway pages, scaled content and location pages, and what did the 2024 to 2026 updates do?

### Takeaway
Google's spam policy names city-targeted pages that "funnel users to one page" as doorway abuse, and its scaled-content policy applies however the pages are made. I found no primary Google statement that addresses city pages for a business with no location in the city; the documented damage cases are thin (one manual action on 3,000+ pages, one set of 200+ AI pages left unindexed, one inferred traffic loss), and none of the 2026 spam updates was announced as targeting location pages.

### Cited Findings

**Operative policy text (Google Search Central, spam policies page, last updated 2026-11-23)**

- Doorway abuse, quoted in full: "Doorway abuse is when sites or pages are created to rank for specific, similar search queries. They lead users to intermediate pages that aren't as useful as the final destination. Examples of doorway abuse include: Having multiple websites with slight variations to the URL and home page to maximize their reach for any specific query; Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page; Generating pages to funnel visitors into the actual usable or relevant portion of a site; Creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy" — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- Scaled content abuse, quoted: "Scaled content abuse is when many pages are generated for the primary purpose of manipulating search rankings and not helping users. This abusive practice is typically focused on creating large amounts of unoriginal content that provides little to no value to users, no matter how it's created." Examples include "Using generative AI tools or other similar tools to generate many pages without adding value for users" and "Creating many pages where the content makes little or no sense to a reader but contains search keywords". The section ends: "If you're hosting such content on your site, exclude it from Search." — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- Google's March 2024 announcement of the scaled-content policy says "producing content at scale is abusive if done for the purpose of manipulating search rankings and that this applies whether automation or humans are involved." — [Google Search Central blog, 5 March 2024](https://developers.google.com/search/blog/2024/03/core-update-spam-policies)
- Google's generative AI guidance (last updated 2026-12-01): "using generative AI tools or other similar tools to generate many pages without adding value for users may violate Google's spam policy on scaled content abuse". It points to Search Quality Rater Guidelines sections 4.6.5 (scaled content abuse) and 4.6.6 (content with little effort, originality or added value). — [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- Google's 2015 doorway-page post (16 March 2015) gives self-test questions, including "Do the pages duplicate useful aggregations of items (locations, products, etc.) that already exist on the site for the purpose of capturing more search traffic?" and "Do these pages exist as an 'island?' Are they difficult or impossible to navigate to from other…" — [Google: An update on doorway pages](https://developers.google.com/search/blog/2015/03/an-update-on-doorway-pages)
- Helpful-content self-assessment (last updated 2026-10-05) asks "Is the content primarily made to attract visits from search engines?", "Does the content provide substantial value when compared to other pages in search results?" and "Are you using extensive automation to produce content on many topics?" — [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

**Google Business Profile rules for service-area businesses (relevant because they limit the map route)**

- "Service-area businesses, or businesses that serve customers at their locations, should have one profile for the central office or location with a designated service area. Service-area businesses can't list a 'virtual' office unless that office is staffed during business hours." — [Google Business Profile guidelines](https://support.google.com/business/answer/3038177?hl=en)
- "If you have different locations for your service business, with separate service areas and separate staff at each location, you're allowed one profile for each location. The boundaries of your profile's overall service area shouldn't extend farther than about 2 hours of driving time from where your business is based." — [Google Business Profile guidelines](https://support.google.com/business/answer/3038177?hl=en)
- "If your business rents a physical mailing address but doesn't operate out of that location, also known as a virtual office, that location isn't eligible for a Business Profile." — [Google Business Profile guidelines](https://support.google.com/business/answer/3038177?hl=en)

**Statements by Google staff**

- 10 Dec 2019: asked about building 1,300 city landing pages for keyword + city, John Mueller replied "That sounds like doorway pages, not something I'd recommend." The business type is not given. — [Search Engine Roundtable, 12 Dec 2019](https://www.seroundtable.com/google-city-landing-pages-doorway-pages-28670.html)
- Dec 2017: Mueller defined a doorway as "a large collection of pages where you're just like tweaking the keywords on those pages", and said a page with "a clear purpose … outside of just I want to rank for this specific variation of the keyword" usually leads to "a reasonable result". — [Search Engine Roundtable, 13 Dec 2017](https://www.seroundtable.com/google-defines-doorway-pages-24910.html)
- Search Engine Roundtable says Google has called city/state landing pages doorway pages since 2008 and repeated it twice in 2015. — [Search Engine Roundtable, 12 Dec 2019](https://www.seroundtable.com/google-city-landing-pages-doorway-pages-28670.html)

**Updates, 2024 to 2026 (Google Search Status Dashboard)**

- Spam updates: March 2024, June 2024, December 2024, August 2025, then five in 2026 (24 March, 24 June, 18 August, 24 September, 8 December). Core updates in 2026: March, May and November, plus a "December 2026 core update" entry dated 24 November that was reported on 9 December as pre-announced and not yet launched (the second point is from a search summary of Search Engine Land). — [Google Search Status Dashboard, ranking history](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)
- The December 2026 spam update ran 8 to 9 December 2026, global and all languages. Google's spam guidance text did not change with it. — [Search Engine Roundtable](https://www.seroundtable.com/google-december-2026-spam-update-42709.html); [Google Search Status Dashboard incident](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z)

**Documented cases**

- **Manual action, 3,000+ location pages (July 2023).** A site with over 3,000 location pages received a Search Console manual action for "thin content with little or no added value" even though each page had been written separately by people. The author's lesson: "Unique is not the same thing as 'not-thin.'" Business type, traffic loss and recovery are not reported. — [Sterling Sky, 7 July 2023](https://www.sterlingsky.ca/thin-content-manual-penalty/)
- **200+ AI-generated service-area pages not indexed (March 2025).** A client published over 200 AI-written service-area pages; "The site's traffic barely budged" and Google "didn't penalize the pages—they just didn't index them." No dates, figures or update are given. — [Sterling Sky, 5 March 2025](https://www.sterlingsky.ca/danger-of-ai-generated-service-area-pages/)
- **National roofing company, 150+ templated city pages (audit dated 27 March 2026).** Ahrefs-estimated organic visits fell from 6,661 (Aug 2025) to 3,033 (Nov 2025). The audit blames the August 2025 spam update on timing alone. The pages shared one template with the city name swapped, and each page's schema listed 50 to 60+ locations. The headline "43%" matches August 2025 to March 2026, not the period the text names. Published by a firm that sells audits; causation is inferred. — [BlitzMetrics, 27 March 2026](https://blitzmetrics.com/seo-audit-how-a-national-roofing-company-built-150-fake-city-pages-and-lost-43-of-its-traffic/)
- **October 2022 spam update.** Search Engine Land reported that duplicate-content location pages were automatically deindexed after the update, that pages with unique content and sites with higher authority were spared, and that Mueller had "confirmed" location pages as doorway pages earlier that year. I could not open the article, so this rests on search-result summaries. — [Search Engine Land, 2022](https://searchengineland.com/location-pages-google-october-spam-update-390016)
- **August 2026 spam update (18 to 21 Aug).** Four anonymised case studies of sites hit: all were large programmatic sites (200K+ queries lost; 1.5M indexed URLs; thin affiliate pages). None was a local service business and location pages are not discussed. — [GSQi (Glenn Gabe), 31 Aug 2026](https://gsqi.com/marketing-blog/august-2026-google-spam-update-case-studies/)
- **Forum reports, August 2026.** A Local Search Forum thread asks whether service-area pages were hit. One member says most of their location pages "fell out of the index" around June 2026; another says several pages "are still ranking well". A later reply: "I've only seen anecdotal data so far." — [Local Search Forum](https://localsearchforum.com/threads/is-google-targeting-service-area-pages-with-the-august-2026-spam-update.63374/)
- **Manual actions rising, October 2026.** A consultant reported requests going "from essentially no requests to several per week" for manual actions involving "thin content, pure spam, and scaled content", adding "Most of these sites are legitimate long standing businesses". Anecdotal. — [Search Engine Roundtable, 8 Oct 2026](https://www.seroundtable.com/google-search-manual-action-spike-42258.html)

### Inferences
- **The plan matches a named doorway example unless each page stands alone.** Fifty-five city pages generated from one list that all lead to one quote form fit "pages targeted at specific regions or cities that funnel users to one page". The defence the policy text allows is that each page is a useful destination and sits in a "clearly defined, browseable hierarchy".
- **The likeliest failure is quiet.** The better-documented outcomes are non-indexing and no traffic (Sterling Sky 2025, the 2022 reports), not a penalty notice. The manual-action case involved thousands of pages, far more than 55.
- **A new domain is the exposed case.** The 2022 reports say higher-authority sites kept their duplicate location pages indexed; a launch-day site has no such cushion. This rests on a source I could not read in full.
- **Launch timing is poor but not decisive.** A spam update finished on 9 December 2026 and a December core update was pre-announced. Neither was announced as targeting location pages.

### Gaps
- No primary Google statement found on city pages for businesses with no physical presence in the city. The 2019 and 2017 Mueller remarks are the closest.
- The claimed 2022 Mueller remarks (February and April) could not be verified against a primary source.
- No case study with first-party Search Console data showing a service-area business losing or keeping city pages through a 2025 or 2026 update.

---

## 2. Which brands rank with large location-page sets, and what is boilerplate versus unique on their pages?

### Takeaway
Across nine brands, the share of a city page that differs from its sibling ranges from 0% to 65%, and that share does not predict ranking. What the ranking pages have in common is first-party local proof (a real local operator, reviews tagged to the city, named local providers), not a high percentage of different words.

### Cited Findings

**Summary table (pages fetched 11 Dec 2026)**

| Brand and pair compared | Words per page | Differs from sibling | What the differing material is | Where it comes from |
| --- | --- | --- | --- | --- |
| Rolling Suds, Austin–Westlake vs Plano–McKinney franchise pages | ~1,400 | 10% | One ~60-word paragraph on local climate and materials, a list of cities, a list of 32 ZIP codes, one sentence naming neighbourhoods, franchise address and phone | Franchise data sheet |
| 1-800-GOT-JUNK metro pages, Austin vs Dallas | ~2,100 | 19% | Franchise address and phone, counties served, a few re-worded paragraphs | Franchise data, re-worded copy |
| 1-800-GOT-JUNK city pages, Round Rock vs Cedar Park | ~2,100 | 0% | Nothing but the city name | City name token |
| LawnStarter, Plano vs Frisco | ~10,000 | 37% | 30+ reviews tagged "in Plano, TX" with dates; provider profiles with ratings and review counts; average yard size; grass types, pests, diseases; a per-visit price range for the metro; a city watering-schedule FAQ; links to three Plano blog posts; "pro recommendations" from jobs | Own job and review records, public horticulture facts, local blog |
| Thumbtack pressure washing, Austin vs Plano | ~3,000 | 41% | Provider cards (name, rating, hires count, review excerpt, "Serves Plano, TX"), customer reviews | Marketplace records |
| Shack Shine, The Woodlands vs Atlanta | ~1,000 | 43% | Short local intro (pines, humidity), service blurbs with a climate mention, a ~250-word franchise-owner biography, phone, email, hours, cities served | Franchise owner |
| Window Genie corporate city pages, Austin vs Plano | ~3,800 | 49% | Mostly the same generic copy re-worded (headings such as "Local and Dependable In Your Area" vs "Local and Trusted In Your Area"; identical FAQ questions with re-worded answers); about ten reviews from the local franchise; franchise name and phone | Copy variants, franchise review feed |
| Perfect Power Wash, Cleveland vs Cincinnati | ~2,200 | 57% | Separately written copy with different section sets; regional climate points; office block; one customer quote; project photos | Written per page |
| Perfect Power Wash, Aurora vs Lorain (small cities, no office) | ~1,700 | 65% | Separately written copy; one or two sentences on the town's character; regional points (humid summers, road salt, freeze-thaw); "Our Office in Norton, Ohio" with the real address; list of nearby cities served | Written per page, regional knowledge |
| Lawn Love, Austin vs Dallas | ~3,100 | 64% | Twelve provider profiles with self-written bios; about twelve reviews; average yard size; grass types; seasonal tips; nearby locations | Marketplace records, public facts |
| Clean Pro Gutter Cleaning, Austin vs Frisco | ~2,400 | 65% | Soil type, tree species and shedding months, annual rainfall, named neighbourhoods, architecture, pests, a seasonal schedule, ten city-specific FAQs (several naming neighbourhoods); a few reviews | A per-city environmental data layer turned into prose |

Sources for the table: [Rolling Suds Austin](https://www.rollingsudspowerwashing.com/austin-westlake/), [Rolling Suds Plano](https://www.rollingsudspowerwashing.com/plano-mckinney-tx/); [1-800-GOT-JUNK Austin](https://www.1800gotjunk.com/en-us/locations/metros/austin), [Dallas](https://www.1800gotjunk.com/en-us/locations/metros/dallas), [Round Rock](https://www.1800gotjunk.com/en-us/locations/cities/round-rock-tx), [Cedar Park](https://www.1800gotjunk.com/en-us/locations/cities/cedar-park-tx); [LawnStarter Plano](https://www.lawnstarter.com/plano-tx-lawn-care), [Frisco](https://www.lawnstarter.com/frisco-tx-lawn-care); [Thumbtack Austin](https://www.thumbtack.com/tx/austin/pressure-washing), [Plano](https://www.thumbtack.com/tx/plano/pressure-washing); [Shack Shine The Woodlands](https://www.shackshine.com/locations/the-woodlands-houston/), [Atlanta](https://www.shackshine.com/locations/atlanta/); [Window Genie Austin](https://www.windowgenie.com/locations/texas/austin/), [Plano](https://www.windowgenie.com/locations/texas/plano/); [Perfect Power Wash Cleveland](https://perfectpowerwash.com/ohio/cleveland/), [Cincinnati](https://perfectpowerwash.com/ohio/cincinnati/), [Aurora](https://perfectpowerwash.com/ohio/aurora/), [Lorain](https://perfectpowerwash.com/ohio/lorain/); [Lawn Love Austin](https://lawnlove.com/texas/austin-lawn-care), [Dallas](https://lawnlove.com/texas/dallas-lawn-care); [Clean Pro Austin](https://cleanproguttercleaning.com/locations/tx/austin), [Frisco](https://cleanproguttercleaning.com/locations/tx/frisco).

**Notes on individual brands**

- **Window Genie runs three page types for one area.** A franchise home page (`/west-austin/`), a corporate city page (`/locations/texas/austin/`) that carries the franchise's reviews and phone, and franchise-owned "geo" pages for smaller towns (`/waco/geo/temple/`). — [Window Genie locations index](https://www.windowgenie.com/locations/)
- **Clean Pro's local material reads as machine-assembled.** Sentences follow one pattern per data field, and some claims overreach: the Austin page's structured data says "Austin requires 3 annual gutter cleanings", which is a recommendation presented as a requirement. — [Clean Pro Austin](https://cleanproguttercleaning.com/locations/tx/austin)
- **Perfect Power Wash is one company, not a franchise or marketplace.** Its Cleveland page says "Seven locations serve homeowners throughout the region" and links to about 48 sibling city pages. Small-city pages name the real office in another town. — [Perfect Power Wash Cleveland](https://perfectpowerwash.com/ohio/cleveland/); [Aurora](https://perfectpowerwash.com/ohio/aurora/)
- **Lawn Love publishes unedited provider and customer text.** One customer review on the Austin page opens with an AI assistant's preamble ("Here's a 400-word glowing review for…"), which shows the review feed is not curated. — [Lawn Love Austin](https://lawnlove.com/texas/austin-lawn-care)

### Inferences
- **Rough share that is locally informative, by my judgement:** Rolling Suds about 10%; 1-800-GOT-JUNK metro pages under 10% and city pages 0%; Window Genie corporate pages 10 to 15% (reviews and franchise details; the rest of the 49% is re-wording); Shack Shine 35 to 40%; LawnStarter 30 to 35%; Thumbtack about 40%; Perfect Power Wash 15 to 25% city- or region-specific within 57 to 65% separately written; Lawn Love about 60%; Clean Pro about 60%, of doubtful value to a reader.
- **Three production models are visible.** (1) Franchise data sheet in a fixed template (Rolling Suds, 1-800-GOT-JUNK, Shack Shine). (2) First-party records poured into a template (LawnStarter, Lawn Love, Thumbtack). (3) Per-page writing (Perfect Power Wash) or its machine imitation (Clean Pro, Window Genie's re-worded copy).
- **The new brand cannot use model 1 or 2 on day one.** It has no franchisees and no records. It can do model 3 honestly now and grow into model 2 as jobs accumulate.
- **Brand-rule conflicts in what these pages use:** owner biographies and photos (Shack Shine), prices (LawnStarter, Lawn Love, Clean Pro titles "From $249"), and "since 1989"-style tenure claims (1-800-GOT-JUNK) are all off-limits for this brand.

### Gaps
- Men In Kilts, Window Hero, TruGreen, Molly Maid and Mr. Rooter were not compared. Window Hero's and Men In Kilts' location indexes returned no parseable city links.
- Angi's city pages could not be fetched, so their structure is not described.
- Each brand was compared on one or two pairs. A different pair could give a different percentage.

---

## 3. Which location pages actually rank and earn traffic, and what separates them from the ones that do not?

### Takeaway
The location pages with real traffic are almost all the landing pages of a verified Google Business Profile, and their traffic is mostly brand searches and local-pack placements. For unbranded "service + city" searches, the pages that rank well are city-specific pages backed by first-party proof (LawnStarter, Perfect Power Wash); identical city-swap pages and machine-written "unique" pages earn almost nothing, even on strong domains.

### Cited Findings

**Top location pages are Business Profile landing pages**

- Window Genie's two biggest pages are franchise home pages reached through Business Profile links (`utm_source=gmb`): Thornton, 17,864 estimated visits a month (37% of the site), and Provo, 9,703 (20%). West Austin's franchise page: 725. — [Semrush, windowgenie.com pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=6&display_sort=traffic_desc&q=windowgenie.com)
- Rolling Suds' top page is the El Paso franchise page at 1,532 visits (24% of the site). Of that, 1,520 comes from the brand search "rolling suds" in the local pack. Its unbranded organic positions are 8 for "pressure washing el paso tx" (90 searches) and 6 for "commercial pressure washing el paso" (50). — [Semrush, Rolling Suds pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=8&display_sort=traffic_desc&q=rollingsudspowerwashing.com); [Semrush, El Paso page keywords](https://www.semrush.com/analytics/organic/positions/?db=us&display_limit=3&display_positions_type=all&display_sort=traffic_desc&export_columns=keyword%2Cposition%2Cvolume%2Ctraffic%2Cposition_type&q=https%3A%2F%2Fwww.rollingsudspowerwashing.com%2Fel-paso%2F)
- Lawn Love's Texas pages with Business Profile tracking earn far more than those without: Austin 1,753, Fort Worth 641, Houston 551, Dallas 184; El Paso without the tag, 163 from 409 keywords. — [Semrush, lawnlove.com /texas/ pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=6&display_sort=traffic_desc&q=lawnlove.com)
- Perfect Power Wash: home page 2,142 (45% of the site); Northeast Ohio office page via Business Profile 562; no city page in the top eight. — [Semrush, perfectpowerwash.com pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=8&display_sort=traffic_desc&q=perfectpowerwash.com)
- Shack Shine's The Woodlands page: 118 visits, of which 112 come from the brand search "shack shine the woodlands". Unbranded: position 7 for "window cleaning the woodlands tx" and 8 for "gutter cleaning the woodlands". — [Semrush, Shack Shine Woodlands keywords](https://www.semrush.com/analytics/organic/positions/?db=us&display_limit=5&display_sort=traffic_desc&export_columns=keyword%2Cposition%2Cvolume%2Ctraffic%2Cposition_type&q=https%3A%2F%2Fwww.shackshine.com%2Flocations%2Fthe-woodlands-houston%2F)

**City pages that rank for unbranded city searches**

- LawnStarter's Plano page ranks 1 for "lawn care services plano" (260 searches) and four close variants. Texas city pages earn 189 to 387 visits each (Denton 387, Plano 268, Frisco 244, Allen 226, McKinney 195, Fort Worth 189). — [Semrush, LawnStarter Plano keywords](https://www.semrush.com/analytics/organic/positions/?db=us&display_limit=5&display_sort=traffic_desc&export_columns=keyword%2Cposition%2Cvolume%2Ctraffic%2Cposition_type&q=https%3A%2F%2Fwww.lawnstarter.com%2Fplano-tx-lawn-care); [Semrush, LawnStarter TX pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=6&display_sort=traffic_desc&q=lawnstarter.com)
- Perfect Power Wash's Cleveland city page ranks 1 for "pressure washing cleveland" (320 searches) and "house washing cleveland oh", and 2 for "cleveland power washing" and "pressure washing cleveland ohio". Estimated traffic is still only 51 a month. Cincinnati: 47. Small-city pages: Aurora 9, Lorain 7, Canton 7. — [Semrush, PPW Cleveland keywords](https://www.semrush.com/analytics/organic/positions/?db=us&display_limit=5&display_sort=traffic_desc&export_columns=keyword%2Cposition%2Cvolume%2Ctraffic%2Cposition_type&q=https%3A%2F%2Fperfectpowerwash.com%2Fohio%2Fcleveland%2F); [Semrush, PPW /ohio/ pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=6&display_sort=traffic_desc&q=perfectpowerwash.com)
- Thumbtack's Houston pressure washing page ranks 6 for "power washing houston" (480), "pressure washing houston tx" (390) and two variants, for 121 visits. Dallas: 39. Austin: 31. Smaller Texas cities: 9 each. — [Semrush, Thumbtack Houston keywords](https://www.semrush.com/analytics/organic/positions/?db=us&display_limit=5&display_sort=traffic_desc&export_columns=keyword%2Cposition%2Cvolume%2Ctraffic%2Cposition_type&q=https%3A%2F%2Fwww.thumbtack.com%2Ftx%2Fhouston%2Fpressure-washing); [Semrush, Thumbtack TX pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=6&display_sort=traffic_desc&q=thumbtack.com)
- Angi's Texas pressure washing pages: Austin 21, Frisco 18, Cypress 17, Houston 17, Sugar Land 16. — [Semrush, angi.com TX pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=5&display_sort=traffic_desc&q=angi.com)

**City pages that do not rank**

- 1-800-GOT-JUNK's Texas city pages, identical but for the city name, earn 0 to 4 visits each (Cypress 4; Boerne, Conroe, Frisco, Katy 2 each). The same site's metro pages, tied to franchises, do much better (Houston 195, Nashville 290, Tampa 22,930). — [Semrush, 1800gotjunk.com city pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=6&display_sort=traffic_desc&q=1800gotjunk.com)
- Window Genie's franchise "geo" town pages earn 5 to 32 visits each across the whole country (best: Alpharetta 32). — [Semrush, windowgenie.com /geo/ pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=5&display_sort=traffic_desc&q=windowgenie.com)
- Window Genie's corporate Austin city page earns 112 visits, all from brand searches ("window genie austin" at position 1). Its unbranded positions are 56 to 88. — [Semrush, Window Genie Austin keywords](https://www.semrush.com/analytics/organic/positions/?db=us&display_limit=5&display_sort=traffic_desc&export_columns=keyword%2Cposition%2Cvolume%2Ctraffic%2Cposition_type&q=https%3A%2F%2Fwww.windowgenie.com%2Flocations%2Ftexas%2Faustin%2F)
- Clean Pro's Texas city pages, the most "different" pages in the sample at 65%, earn 0 to 21 visits (Flower Mound 21, Dallas 13, Austin 7, Houston 1). The Austin page sits at position 50 for "gutter cleaning austin" (720 searches) and 39 to 42 for "austin gutter cleaning". — [Semrush, Clean Pro TX pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=8&display_sort=traffic_desc&q=cleanproguttercleaning.com); [Semrush, Clean Pro Austin keywords](https://www.semrush.com/analytics/organic/positions/?db=us&display_limit=4&display_sort=volume_desc&export_columns=keyword%2Cposition%2Cvolume%2Ctraffic%2Cposition_type&q=https%3A%2F%2Fcleanproguttercleaning.com%2Flocations%2Ftx%2Faustin)

### Inferences
- **Proof separates ranking pages from non-ranking ones; word difference does not.** Rolling Suds ranks on page one in El Paso with a 10%-different page because a real franchise with a Business Profile stands behind it. Clean Pro's 65%-different pages sit on pages four and five.
- **Even a number-one city page earns little.** Perfect Power Wash at position 1 for a 320-search term gets an estimated 14 visits from it. Map results and ads take most clicks on these searches. Thumbtack's and Angi's pages confirm it: national marketplaces draw only 16 to 121 visits a month from a Texas city's pressure washing searches.
- **Expected yield for the plan is small per page.** If the new brand's pages reached positions 5 to 8 in a year, the evidence here suggests single- or low double-digit monthly visits per city page outside the four big metros. This is my reading of the figures, not a forecast.
- **Big-city pages carry the set.** Within every brand, the metro pages earn most and small-town pages earn close to nothing.
- **Semrush's page totals overstate organic strength** for any URL that is a Business Profile landing page, because local-pack placements are counted.

### Gaps
- No history was pulled, so I cannot say whether any of these page sets rose or fell with a specific update.
- Clean Pro's whole site shows under about 1,000 estimated visits a month; whether that reflects a penalty, a migration or simply weak pages is unknown.
- Texas pressure washing rankings by local independents were out of scope (another researcher).

---

## 4. How do marketplaces without local offices make city pages substantive, and what could a new brand produce honestly?

### Takeaway
Marketplaces fill city pages with their own records: named local providers, reviews tagged by city and date, job counts, local price ranges and job-derived statistics, then add a thin layer of public local facts. A new brand can honestly produce the public-facts layer now and the records layer only as jobs accumulate; prices are excluded by brand rule.

### Cited Findings
- **LawnStarter (Plano).** Reviews labelled with first name, initial and "in Plano, TX"; provider profiles with rating and review count; a dated "Local Lawn Care Facts & Resources" block (average yard size 6,883 sq ft, grass types, cutting heights, pests, diseases, planting time); a price range described as "based on prices across the Dallas-Plano-Irving area"; a FAQ on the city's watering schedule; "Pro Recommendation" items drawn from jobs; three Plano blog posts; a "Top Plano, TX Lawn Services of December 2026" list. — [LawnStarter Plano](https://www.lawnstarter.com/plano-tx-lawn-care)
- **Lawn Love (Austin).** Twelve "Top Rated" providers with self-written bios; customer reviews; "Lawn care facts" (average yard size 4,582 sq ft, grass types); an "Is it a good time to book?" seasonal note; related services in the city; nearby locations. — [Lawn Love Austin](https://lawnlove.com/texas/austin-lawn-care)
- **Thumbtack (Austin, Plano).** A ranked provider list where each card shows rating, "hires on Thumbtack" count, a review excerpt and "Serves Plano, TX"; providers based in neighbouring towns appear on the city page under that "serves" label; nine FAQs identical across cities; links to cost guides, related services in the city and five nearby cities. — [Thumbtack Plano](https://www.thumbtack.com/tx/plano/pressure-washing); [Thumbtack Austin](https://www.thumbtack.com/tx/austin/pressure-washing)
- **Angi.** Not fetched (HTTP 403). Its Texas pressure washing pages earn 16 to 21 visits each. — [Semrush, angi.com TX pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=5&display_sort=traffic_desc&q=angi.com)

### Inferences

| Marketplace element | Can the new brand produce it honestly? |
| --- | --- |
| Named local providers with bios and ratings | No. The site does not name crews, by brand rule. |
| Reviews tagged by city and date | Yes, from the first job in each city. Until then, show none for that city. |
| Job counts ("hires") per city | Yes, once nonzero. A count of jobs completed in the city, with the date last updated. |
| Local price ranges | No. Brand rule: no prices. |
| Job-derived statistics (typical surface, job size, duration) | Yes, from job records, once there are enough jobs for the figure to mean something. |
| Local climate, housing and regulation facts | Yes, now, from public sources (question 5). |
| City FAQ on a local rule (watering schedule) | Yes, now. The pressure washing equivalent is the city's drought-stage and wash-water rules. |
| Local blog posts | Yes, at a cost in writing time. |
| Nearby-city and related-service links | Yes, now. |

- **The marketplace pages show their freshness.** LawnStarter stamps the facts block and the "top services" list with the current date and month. A dated "last updated" line on city facts is an honest equivalent.
- **"Serves [City]" is the marketplaces' honest phrasing for a provider not based in the city.** It is a model for a brand with no crew in town.

### Gaps
- LawnStarter's and Lawn Love's methods for average yard size and price ranges are not stated on the pages.
- Angi's local cost modules were not examined.

---

## 5. What public data could supply genuine per-city content for Texas pressure washing pages?

### Takeaway
Housing age and type, climate normals, and local water and wash-water rules are available from primary public sources at city or utility level. Siding and roofing materials, water hardness, pollen and HOA prevalence exist only at coarser levels or need one-by-one lookup.

### Cited Findings

| Topic | Source | Granularity | Notes |
| --- | --- | --- | --- |
| Housing age | Census ACS 5-year, table B25034 "Year Structure Built" (decade bands from "Built 2020 or later" to "Built 1939 or earlier") | City (Census place); 5-year estimates cover "Data for all areas" | Latest vintage on the API on 11 Dec 2026 is 2024 (2020 to 2024); the 2025 vintage returned 404 |
| Housing type | Census ACS 5-year, table B25024 "Units in Structure" | City | Single-family detached share, apartments, mobile homes |
| Rainfall and temperature | NOAA NCEI U.S. Climate Normals 1991–2020 | Weather station; "almost 15,000" stations | Monthly and annual precipitation and temperature. A city uses its nearest station |
| Humidity | NOAA NCEI Comparative Climatic Data | "Major U.S. weather observing stations" only | Average morning and afternoon relative humidity. Suburbs must borrow the metro station. Edition is CCD-2018 |
| Pollen | AAFA Allergy Capitals report (released 10 March 2026) | 100 largest metro areas, annual ranking | Houston ranked least challenging of 100 in 2026; McAllen 92nd (read from search summaries of the report and press coverage). A ranking, not counts |
| Drought stage and watering rules | Each utility's drought page (Austin Water, SAWS and others) | Utility | Changes during the year; needs a date stamp and re-checks |
| State list of systems restricting water use | TCEQ "List of Texas PWSs Limiting Water Use to Avoid Shortages" | Public water system, self-reported | The page URL returned 404 when I fetched it on 11 Dec 2026; a search-engine copy was dated April 2026 |
| Wash-water and stormwater rules | City stormwater pages | City | See the city examples below |
| Water hardness | Utility annual water quality reports; TCEQ Drinking Water Viewer | Public water system | No statewide table by city found. One-by-one lookup |
| HOA prevalence | Texas Real Estate Commission HOA management certificate database | Per association, with county, city and ZIP | Search results showed a total of 14,839 certificates and a bulk CSV listing; neither verified on the live site |
| Exterior wall material, regional | Census Survey of Construction, via NAHB | Census division (West South Central) | 62% of new single-family homes started there in 2019 had brick or brick veneer as the primary exterior. New homes only |
| Exterior wall material, parcel | Harris Central Appraisal District public data | Parcel, Harris County | Codebook lists exterior wall among building attributes. Other counties not checked |

Sources: [Census ACS B25034 variables](https://api.census.gov/data/2024/acs/acs5/groups/B25034.html); [Census: 1-year vs 5-year estimates](https://www.census.gov/programs-surveys/acs/guidance/estimates.html); [NOAA NCEI Climate Normals](https://www.ncei.noaa.gov/products/land-based-station/us-climate-normals); [NOAA NCEI Comparative Climatic Data](https://www.ncei.noaa.gov/products/land-based-station/comparative-climatic-data); [AAFA 2026 Allergy Capitals report](https://aafa.org/wp-content/uploads/2026/03/aafa-2026-allergy-capitals-report.pdf); [TCEQ PWS restrictions list](https://www.tceq.texas.gov/drinkingwater/trot/droughtw.html); [TCEQ Drinking Water Viewer guide, July 2026](https://www.tceq.texas.gov/downloads/drinking-water/gi-673_dwv-user-guide.pdf); [Texas HOA management certificates](https://www.hoa.texas.gov/); [data.gov listing of TREC HOA certificates](https://catalog.data.gov/dataset/trec-hoa-management-certificates); [NAHB, 2020](https://www.nahb.org/blog/2020/10/regional-variations-on-most-popular-exterior-wall-materials); [HCAD public data](https://hcad.org/hcad-online-services/pdata/).

**City rules that bear directly on pressure washing**

- **San Antonio.** "Per City of San Antonio Ordinance, any person who uses a power washer in any commercial manner or for compensation must register with San Antonio Water System obtain a certificate for such use." Also: "Washing impervious cover is prohibited during drought, with exceptions for health and safety." — [SAWS power washing page](https://www.saws.org/conservation/commercial-programs-rebates/power-washing/)
- **San Antonio drought status.** SAWS ended Stage 3 restrictions on 4 August 2026. Current stage in December 2026 not confirmed. — [Texas Public Radio, 3 Aug 2026](https://www.tpr.org/news/2026-08-03/saws-eases-drought-restrictions-tomorrow-watering-rules-remain-unchanged)
- **Austin (read from search summaries of the city's pages).** Under Conservation Stage, power washing outdoor surfaces is allowed only with a hose that has a positive shut-off or a bucket, and commercial pressure washing equipment must meet efficiency requirements. Austin returned to Conservation Stage on 26 August 2025; current stage not confirmed. Wash water containing cleaning agents must go to the sanitary sewer, not a storm drain. — [Austin Water watering day page](https://www.austintexas.gov/department/find-your-watering-day); [Austin Water news, 2025](https://www.austintexas.gov/water/news/austin-returns-conservation-stage-watering-restrictions); [City of Austin pressure washing guide](https://austintexas.gov/sites/default/files/files/Watershed/Austin-Guides/AGT-Pressure-wash.pdf)
- **Sugar Land.** "Discharge of pressure washing wastewater to the storm drain is prohibited because it contains pollutants from the objects or surfaces being cleaned and/or from the cleaning compounds being used." — [City of Sugar Land](https://sugarlandtx.gov/676/Pressure-Washing)
- **Fort Worth.** The city runs a permit programme for mobile commercial power washers under its stormwater permit. Read from a search summary; the page blocked direct fetching. — [City of Fort Worth](https://www.fortworthtexas.gov/departments/environmental-services/environmental-quality/stormwater-quality/powerwash)

### Inferences
- **Local rules are the strongest honest differentiator for this trade.** A page that says how the city's drought stage and wash-water rules affect a job, and that the crew is registered where registration is required, is useful to a customer and cannot be produced by swapping a city name. It also creates a compliance duty: the San Antonio page is only honest if the subcontractor holds the SAWS certificate.
- **Housing age and type support specific service advice.** A city where most homes were built after 2000 (Frisco, Cypress) calls for different emphasis than one with pre-1970 stock (parts of Houston, Galveston). The page can cite the ACS share and year.
- **Regional facts should be labelled as regional.** Brick share, humidity and pollen are metro- or division-level. Presenting them as city facts would be an invented local fact.
- **Dated facts need an owner.** Drought stages changed in both Austin (August 2025) and San Antonio (August 2026). A stale stage on 55 pages is worse than none; store the stage, source URL and date checked in the city data list.

### Gaps
- No public per-city source found for roofing material, algae or mildew prevalence, or pollen counts. Houston Health Department pollen data did not surface in search.
- Whether the TCEQ viewer exposes hardness results to the public was not confirmed.
- No state-level TCEQ rule specific to mobile pressure washing wastewater was found; the rules located are municipal.
- Deed-restriction prevalence (as distinct from registered HOAs) has no source here.
- Wash-water rules were checked for four cities only, not all 55.

---

## 6. Internal linking and architecture: what do ranking brands use and what do practitioners recommend?

### Takeaway
Every ranking brand places city pages in a browsable hierarchy (locations index, then state or metro hub, then city) and cross-links each city page to nearby cities and to services. URL pattern varies across brands that rank, so it does not appear to matter; flat and nested patterns both hold number-one positions.

### Cited Findings

**URL patterns observed**

| Brand | Pattern | Ranking evidence |
| --- | --- | --- |
| LawnStarter | Flat: `/plano-tx-lawn-care` | Position 1, "lawn care services plano" |
| Perfect Power Wash | State folder: `/ohio/cleveland/` | Position 1, "pressure washing cleveland" |
| Thumbtack | State, city, service: `/tx/houston/pressure-washing` | Position 6, "power washing houston" |
| Lawn Love | State folder, suburbs nested under the metro: `/texas/austin-lawn-care/round-rock-lawn-care` | Austin 1,753 visits (Business Profile) |
| Rolling Suds | Franchise slug at the root: `/el-paso/`, services nested beneath | Position 8, "pressure washing el paso tx" |
| Shack Shine | `/locations/the-woodlands-houston/` | Position 7 to 8 on two unbranded terms |
| Window Genie | `/locations/texas/austin/` plus `/locations/texas/houston/gutter-cleaning/` | Brand terms only |
| Clean Pro | `/locations/tx/austin` | Positions 39 to 50 |
| 1-800-GOT-JUNK | `/en-us/locations/metros/austin`, `/en-us/locations/cities/round-rock-tx` | City pages 0 to 4 visits |

Sources: the brand pages listed under question 2 and the Semrush reports under question 3.

**Linking modules observed**

- **Perfect Power Wash.** City page links to a "Service Areas" index, the state hub, each office page and about 48 sibling city pages under "Areas We Service Near Cleveland". Three-level breadcrumb in structured data. — [Perfect Power Wash Cleveland](https://perfectpowerwash.com/ohio/cleveland/)
- **LawnStarter.** City page links to 30+ nearby city pages, four service-in-city pages (`/plano-tx-landscaping` and others) and three city blog posts. — [LawnStarter Plano](https://www.lawnstarter.com/plano-tx-lawn-care)
- **Thumbtack.** Breadcrumb of state, city, service; about 15 related services in the same city; five nearby cities for the same service. — [Thumbtack Austin](https://www.thumbtack.com/tx/austin/pressure-washing)
- **1-800-GOT-JUNK.** Metro page links down to 12 city pages and about 15 item-in-metro pages. — [1-800-GOT-JUNK Austin](https://www.1800gotjunk.com/en-us/locations/metros/austin)
- **Clean Pro.** State hub lists "Major Metro Service Hubs" and regional groupings; city pages list neighbours grouped by sub-region. — [Clean Pro Texas hub](https://cleanproguttercleaning.com/locations/tx)
- **Window Genie.** Locations index, then state, then city; "Most Popular Cities" and "Our States" blocks on every page. — [Window Genie locations](https://www.windowgenie.com/locations/)

**Google and practitioners**

- Google lists as doorway abuse "substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy", and asks whether pages "exist as an 'island'". — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies); [Google, 2015](https://developers.google.com/search/blog/2015/03/an-update-on-doorway-pages)
- Sterling Sky (opinion, Jan 2024): link each service-area page from the main navigation, home page, relevant service pages and blog posts; add a global "areas we serve" block; build a hub page with a service-area map; link city pages back to main service pages. — [Sterling Sky, 9 Jan 2024](https://www.sterlingsky.ca/how-to-create-unique-and-helpful-service-area-pages-for-local-businesses/)
- Whitespark (opinion, Oct 2024): keep URLs simple (just the city name is preferred); in-content links are worth more than navigation or footer links; avoid long lists of cities and postal codes. — [Whitespark, 22 Oct 2024](https://whitespark.ca/blog/rank-in-cities-with-no-physical-address/)
- Whitespark (opinion, Dec 2025): make city pages crawlable through a service-area menu, a "where we serve" page and/or an HTML sitemap; link city pages to each other and to service pages. — [Whitespark guide, 18 Dec 2025](https://whitespark.ca/guides/guide-to-the-perfect-service-area-landing-page/)

### Inferences
- **The plan's flat path is defensible.** `/pressure-washing-austin-tx` matches LawnStarter's pattern, which ranks first. No evidence here favours changing it.
- **What the plan lacks is the hierarchy.** It has no Texas hub or metro hubs. The brands that rank all have a browsable route from an index to each city, and Google's policy text names the absence of one. A `/service-areas` page grouped by the plan's five metro groups, with breadcrumbs of Home, Service areas, Metro, City, would supply it without changing city URLs.
- **Nearby-city links should follow real geography.** The plan already groups cities by metro; linking each city to the other cities in its metro (and to the metro's anchor city) mirrors what Perfect Power Wash, LawnStarter and Thumbtack do.
- **Rolling Suds' ZIP-code lists and ZIP pages rank in places but sit close to what Whitespark warns against.** I would not copy them.

### Gaps
- No controlled test found comparing URL patterns or footer city lists.
- I did not crawl any site fully, so link counts are from single pages.
- Search Engine Land's 2025–2026 guide on multi-location site structure returned HTTP 403.

---

## 7. Structured data for service-area pages with no local address

### Takeaway
Google's LocalBusiness documentation requires an `address` defined as "the physical location of the business", so a per-city LocalBusiness block for a city with no premises has no honest way to meet it. Ranking brands mostly attach the real operator's address and an `areaServed` list; FAQ rich results were retired in May 2026, so FAQPage markup no longer earns a search feature.

### Cited Findings

**Google documentation**

- LocalBusiness required properties are `address` ("The physical location of the business. Include as many properties as possible.") and `name`. Page last updated 2026-09-08. `areaServed` is not among the properties the page lists as supported. — [Google: LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- General structured-data policies (last updated 2026-07-10): "Don't mark up content that is not visible to readers of the page."; "Don't use structured data to deceive or mislead users. Don't impersonate any person or organization, or misrepresent your ownership, affiliation, or primary purpose."; "Your structured data must be a true representation of the page content." — [Google: structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- FAQ rich results: Google's documentation changelog for 8 May 2026 says "This feature will no longer appear in Google Search starting May 7, 2026", and a later 2026 entry removed the documentation because "The FAQ rich result feature is no longer shown in Google Search results". — [Google Search Central documentation updates](https://developers.google.com/search/updates)

**What the brands use (from the pages' JSON-LD, 11 Dec 2026)**

| Brand and page | Markup | Address handling |
| --- | --- | --- |
| Perfect Power Wash, Cleveland | HomeAndConstructionBusiness, FAQPage, BreadcrumbList | Real office address in another town (Norton, OH) |
| Perfect Power Wash, Aurora | Organization and BreadcrumbList only | No business block at all |
| Window Genie, Austin corporate page | LocalBusiness + HomeAndConstructionBusiness, `areaServed` listing 27 cities, `parentOrganization` | The franchise's real street address |
| Window Genie, Temple "geo" page | LocalBusiness with `areaServed` listing 35 cities | The franchise's locality and postcode, no street |
| Shack Shine, Atlanta | LocalBusiness with `areaServed` (9 cities) | No address |
| 1-800-GOT-JUNK, Round Rock city page | Service with `serviceType`, `areaServed` (City), `provider`; LocalBusiness | The LocalBusiness fields are empty strings, with a national rating of 4.98 from 732,000 |
| Lawn Love, Round Rock | LocalBusiness with `areaServed` as a 56 km GeoCircle, FAQPage, aggregateRating, reviews | City and postcode only, no street |
| LawnStarter, Plano | LocalBusiness with aggregateRating and 30 reviews | A Plano street address |
| Thumbtack | BreadcrumbList; ItemList of LocalBusiness (the listed providers) | Providers' own |
| Clean Pro, Austin | HomeAndConstructionBusiness, Service with `areaServed` (City) and price range, Map | `streetAddress` is the text "Mobile Service (SAB)" with city-centre coordinates |

Sources: the brand pages listed under question 2, plus [Window Genie Temple](https://www.windowgenie.com/waco/geo/temple/) and [Lawn Love Round Rock](https://lawnlove.com/texas/austin-lawn-care/round-rock-lawn-care).

- The BlitzMetrics audit flags as a fault that each city page's schema listed 50 to 60+ locations, and recommends one location per page. Opinion. — [BlitzMetrics, 27 March 2026](https://blitzmetrics.com/seo-audit-how-a-national-roofing-company-built-150-fake-city-pages-and-lost-43-of-its-traffic/)
- Whitespark advises against review markup on third-party reviews; mark up only original testimonials. Opinion, citing Google's rules. — [Whitespark, 22 Oct 2024](https://whitespark.ca/blog/rank-in-cities-with-no-physical-address/)

### Inferences
- **A conservative set for a city page with no premises:** one site-wide Organization (or a single LocalBusiness for the real base, if there is one), a Service block per city page with `serviceType`, `provider` pointing to that organisation and `areaServed` naming the one city, and a BreadcrumbList. This copies the 1-800-GOT-JUNK and Clean Pro Service pattern without their faults. Google documents no search feature for Service or `areaServed`, so the benefit is clarity, not a rich result.
- **Patterns to avoid.** A placeholder street address (Clean Pro), empty LocalBusiness fields (1-800-GOT-JUNK), a street address in a city where the business has no premises (LawnStarter's Plano address was not verified either way), a national rating attached to a city page, and one page listing dozens of cities in `areaServed`.
- **FAQPage markup is now optional.** It earns no feature. Visible FAQs still help readers.
- **No ranking brand shows a benefit from schema.** The best- and worst-ranking pages both carry rich markup; Perfect Power Wash's small-city pages carry almost none.

### Gaps
- Whether BreadcrumbList and review-snippet eligibility rules changed in 2026 was not re-checked.
- No Google statement found on `areaServed` or on Service markup for service-area businesses.
- No test found isolating the effect of schema on city-page ranking.

---

## 8. Service-by-city pages: when do ranking brands create them, and do they rank?

### Takeaway
Most multi-location brands do build service-by-city pages, and they earn traffic comparable to, but not more than, the brand's plain city pages: typically tens of visits a month. The one single-company power washing brand in the sample, Perfect Power Wash, ranks first in its home city without them.

### Cited Findings
- **Window Genie.** Two of its six highest-traffic Texas corporate location pages are service-by-city pages: Georgetown holiday lighting (40 visits) and Houston gutter cleaning (24). — [Semrush, windowgenie.com /locations/texas/](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=6&display_sort=traffic_desc&q=windowgenie.com)
- **Rolling Suds.** Every franchise has nested service pages. The best is Las Vegas driveway cleaning at 136 visits; then Austin driveway cleaning 19, Charleston roof cleaning 18, San Antonio roof cleaning 13, Boise 11, Miami 10. A Las Vegas ZIP-code page earns 129. — [Semrush, Rolling Suds residential pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=6&display_sort=traffic_desc&q=rollingsudspowerwashing.com)
- **LawnStarter, Thumbtack, 1-800-GOT-JUNK** all publish service-in-city or item-in-metro pages (for example `/plano-tx-landscaping`, `/tx/austin/roof-cleaning`, `/locations/categories/austin-furniture-removal`). Their traffic was not measured. — [LawnStarter Plano](https://www.lawnstarter.com/plano-tx-lawn-care); [Thumbtack Austin](https://www.thumbtack.com/tx/austin/pressure-washing); [1-800-GOT-JUNK Austin](https://www.1800gotjunk.com/en-us/locations/metros/austin)
- **Perfect Power Wash.** No service-by-city page appears among its top pages; its national service pages do (house wash 188 visits, driveway 171, roof treatment 78). — [Semrush, perfectpowerwash.com pages](https://www.semrush.com/analytics/organic/pages/?db=us&display_limit=8&display_sort=traffic_desc&q=perfectpowerwash.com)
- Sterling Sky (opinion): build a city-specific service page where the market is large and competitive; avoid multiplying city and service pages because they can compete with each other. — [Sterling Sky, 9 Jan 2024](https://www.sterlingsky.ca/how-to-create-unique-and-helpful-service-area-pages-for-local-businesses/)
- Whitespark (opinion): for most small businesses a page for every service and city combination is "overkill". — [Whitespark guide, 18 Dec 2025](https://whitespark.ca/guides/guide-to-the-perfect-service-area-landing-page/)

### Inferences
- **The plan's decision to launch with none is sound.** Service-by-city pages multiply the page count (10 services by 55 cities is 550 pages) for tens of visits each at best, and raise the scaled-content exposure.
- **The first exception is already identified in the plan.** Gutter cleaning draws more city-named searches than pressure washing in Houston, San Antonio and Dallas. Four gutter-cleaning pages for the four big metros, added after the city pages are indexed and with their own content, fits Sterling Sky's "large and competitive market" test.

### Gaps
- No measurement of the marketplaces' service-by-city pages.
- No evidence on whether service-by-city pages take rankings from the same site's city page.

---

## 9. Minimum unique content, and documented failures

### Takeaway
No source gives a credible minimum word count or percentage. One practitioner case shows 35 pages that were about 85% similar ranking and selling, while 3,000 separately worded pages drew a manual action; the working rule from both evidence and Google's text is usefulness and proof per page, and a number of pages small enough to do that for.

### Cited Findings
- **35 similar pages worked.** A lawn care company's 35 service-area pages were about 84 to 85% similar (measured with Siteliner) and "they all ranked well and led to new sales". One client; results shown only as a chart. — [Sterling Sky, 17 May 2024](https://www.sterlingsky.ca/stop-1000-hours-on-service-area-pages/)
- **Scale threshold (opinion).** The same author says "a few dozen" similar pages should be fine and risk rises at "100's and 1000's of pages". — [Sterling Sky, 17 May 2024](https://www.sterlingsky.ca/stop-1000-hours-on-service-area-pages/)
- **Cap (opinion).** "10 to 15 city pages, max"; ranking in 25+ neighbouring cities is unlikely. No data behind it. — [Whitespark, 22 Oct 2024](https://whitespark.ca/blog/rank-in-cities-with-no-physical-address/)
- **Staging (opinion).** Publish a few pages at a time and measure before adding more; apply effort to the most important pages first. — [Sterling Sky, 7 July 2023](https://www.sterlingsky.ca/thin-content-manual-penalty/); [Sterling Sky, 9 Jan 2024](https://www.sterlingsky.ca/how-to-create-unique-and-helpful-service-area-pages-for-local-businesses/)
- **What to put on the page (opinion, three guides).** City-specific reviews; job photos and case studies from the city; a map of the area served; city FAQs; local conditions such as "older housing stock, humidity, or freeze-thaw cycles"; local rules; community involvement; guarantee; clear contact details. — [Whitespark guide, 18 Dec 2025](https://whitespark.ca/guides/guide-to-the-perfect-service-area-landing-page/); [BrightLocal, updated Oct 2025](https://www.brightlocal.com/learn/service-area-pages/); [Sterling Sky, 9 Jan 2024](https://www.sterlingsky.ca/how-to-create-unique-and-helpful-service-area-pages-for-local-businesses/)
- **AI-written local colour fails (qualitative test).** Sterling Sky says ChatGPT-generated hyper-local content "failed pretty epically" in its test; no data given. — [Sterling Sky, 9 Jan 2024](https://www.sterlingsky.ca/how-to-create-unique-and-helpful-service-area-pages-for-local-businesses/)
- **Failures:** the 3,000-page manual action, the 200+ unindexed AI pages, the roofing company's 150+ pages and the 2022 deindexing reports are listed under question 1.
- **From my own sample:** ranking pages range from 10% different (Rolling Suds) to 57 to 65% (Perfect Power Wash); non-ranking pages range from 0% (1-800-GOT-JUNK cities) to 65% (Clean Pro). Sources under questions 2 and 3.

### Inferences

**A practical model for the city-page template and its data.** This is my synthesis of the findings above; no single source prescribes it.

*Page blocks*

| Block | Same on every page? | Content |
| --- | --- | --- |
| Heading, intro, quote button | Template with city fields | States plainly that the brand serves the city through insured local crews |
| Services offered in the city | Fixed, links to each service page | Reorder by what the city's housing calls for |
| What homes here need | Researched per city | Housing age and type (ACS, with year), dominant materials labelled as regional where they are, climate drivers of algae and staining from the nearest NOAA station |
| Local rules | Researched per city | Current drought stage and what it means for washing; wash-water disposal rule; any registration the city requires. Each with source link and date checked |
| Areas covered | Data per city | Named neighbourhoods or ZIP areas actually served, and a map. No long ZIP lists |
| Proof | Data per city, empty at launch | Count of jobs done in the city, reviews tagged with city and month, the brand's own before-and-after photos tagged by neighbourhood. Hidden until real |
| City FAQs | Researched per city | Two to four questions that only make sense locally (HOA notice rules, watering days, hard-water spotting) |
| Guarantee and how it works | Fixed | Same everywhere |
| Nearby cities and breadcrumb | Data per city | Other cities in the metro; Home, Service areas, Metro, City |

*Fields for the city data list*

- City name, slug, metro, county, published switch.
- ACS place code; share of homes by decade built; single-family share; data year.
- Nearest NOAA station; annual rainfall; wettest months; humidity station where one exists.
- Water utility; drought stage; stage rule for washing; source URL; date checked.
- Wash-water rule summary; registration required (yes or no); source URL; date checked.
- Neighbourhoods served; nearby cities.
- Crew enrolled (yes or no); jobs completed; last job month; review IDs; photo IDs.
- Researcher's notes with a source for every local claim.

*Rules*

1. **Every local claim has a source and a date in the data list.** No source, no sentence.
2. **Regional facts are labelled regional.** A division-level brick share is not a city fact.
3. **No proof block until proof exists.** No borrowed reviews under a city heading, no national rating on a city page.
4. **Each page must stand alone as the destination** for someone in that city: what is offered, what local conditions and rules mean for the job, how coverage works, how to book.
5. **Publish in waves and watch indexing.** The practitioner evidence favours starting with the pages that can be done well.
6. **Unpublish or noindex pages that stay unindexed or unstaffed.** Google's own instruction for scaled content is to "exclude it from Search".
7. **No machine-written local colour without checking.** Clean Pro's pages show what unchecked generation produces, and where it ranks.

- **Where this conflicts with the current plan.** The plan publishes 55 pages at once on a new domain. Whitespark's cap is 10 to 15; Sterling Sky's comfort zone is "a few dozen" with staging. The 37 cities at 100+ searches, released metro by metro, sit inside the practitioner range; all 55 at launch sits at its edge. This is a judgement for the owner, and the evidence base is opinion plus one case.
- **Effort estimate implied.** Perfect Power Wash's ranking pages carry roughly 1,000 to 1,400 separately written words each. For a templated page with the blocks above, the researched blocks come to perhaps 250 to 400 words of sourced, city-specific material. I have no evidence that this amount is sufficient; it is what the honest data can support.

### Gaps
- No study with a control group on how much unique content a city page needs.
- The Sterling Sky 35-page study's rankings and sales figures are not published as numbers.
- No documented case of a set of roughly 50 well-differentiated city pages on a new domain, in either direction.

---

## 10. How do sites handle a city page where they have not yet done a job, and how do they add proof over time?

### Takeaway
The honest patterns in the sample are to say where the service comes from ("serves [City]", "our office in [other town]"), to show no local address, and to leave city-labelled proof off until it exists. Several ranking brands blur this by placing non-local reviews or national ratings under a city heading, which the new brand should not copy.

### Cited Findings

**Honest patterns observed**

- **Name the real base.** Perfect Power Wash's Aurora page has no Aurora address; it shows "Our Office in Norton, Ohio" with the street address and a list headed "Areas We Service Near Norton". Its structured data has no local business block. — [Perfect Power Wash Aurora](https://perfectpowerwash.com/ohio/aurora/)
- **"Serves" labelling.** Thumbtack shows providers based in neighbouring towns on a city page under the label "Serves Plano, TX". — [Thumbtack Plano](https://www.thumbtack.com/tx/plano/pressure-washing)
- **Say who does the work.** 1-800-GOT-JUNK's Round Rock page says service comes "when you book with 1-800-GOT-JUNK? Austin", the metro franchise. — [1-800-GOT-JUNK Round Rock](https://www.1800gotjunk.com/en-us/locations/cities/round-rock-tx)
- **Area served without an address.** Shack Shine and Lawn Love mark up cities or a radius served with no street address. — [Shack Shine Atlanta](https://www.shackshine.com/locations/atlanta/); [Lawn Love Round Rock](https://lawnlove.com/texas/austin-lawn-care/round-rock-lawn-care)

**Patterns that blur the truth**

- **Non-local review under a city heading.** Perfect Power Wash's Aurora page shows, under "Aurora's Top Rated Power Washers", the same customer quote that appears on its Cleveland page. — [Perfect Power Wash Aurora](https://perfectpowerwash.com/ohio/aurora/); [Cleveland](https://perfectpowerwash.com/ohio/cleveland/)
- **National rating on a city page.** 1-800-GOT-JUNK's Round Rock markup carries a 4.98 rating from 732,000 ratings. — [1-800-GOT-JUNK Round Rock](https://www.1800gotjunk.com/en-us/locations/cities/round-rock-tx)
- **Placeholder address.** Clean Pro's Austin markup gives "Mobile Service (SAB)" as the street address. — [Clean Pro Austin](https://cleanproguttercleaning.com/locations/tx/austin)

**Practitioner guidance**

- Build the city page "similar to any other location landing page" but with no local business address. Until local testimonials exist, third-party reviews can be shown through the review site's own embed, without review markup. Add projects and case studies from the city with the customer's problem, the solution and the outcome. Opinion. — [Whitespark, 22 Oct 2024](https://whitespark.ca/blog/rank-in-cities-with-no-physical-address/)
- Use separate "service area landing pages" for cities served without premises and "location pages" for cities with premises, and link the two. Opinion. — [Whitespark guide, 18 Dec 2025](https://whitespark.ca/guides/guide-to-the-perfect-service-area-landing-page/)
- Embed reviews from customers in the specific area as the main way to make a service-area page useful. Opinion. — [Sterling Sky, 7 July 2023](https://www.sterlingsky.ca/thin-content-manual-penalty/)
- Google Business Profile rules allow one profile per staffed location and none for virtual offices, so a city with no staff cannot honestly have a map listing. — [Google Business Profile guidelines](https://support.google.com/business/answer/3038177?hl=en)

**How proof accumulates on the pages that rank**

- LawnStarter's city pages add, from records: reviews with city and date, provider ratings and review counts, job-based recommendations and a monthly "top services" list. — [LawnStarter Plano](https://www.lawnstarter.com/plano-tx-lawn-care)
- Thumbtack shows a running "hires on Thumbtack" count per provider. — [Thumbtack Plano](https://www.thumbtack.com/tx/plano/pressure-washing)

### Inferences
- **Honest phrasing for a day-one city page.** Say the brand "serves" the city, that jobs are carried out by insured local crews the brand assigns, and that scheduling depends on crew availability there. Avoid "our Austin team", "locally owned" or "based in". The site's "our crews" wording describes subcontractors; whether that needs a disclosure is a legal question I did not research.
- **A proof ladder driven by the data list.** Stage 0 (no jobs): rules, housing and climate blocks only, no proof block. Stage 1 (first jobs): job count and month of latest job. Stage 2 (reviews): city-tagged reviews with month. Stage 3 (photos): the brand's own before-and-after photos tagged by neighbourhood, which also satisfies the no-stock-photos rule. Stage 4 (enough volume): job-derived statistics such as most-requested service in the city.
- **The "published" switch in the plan matters more than it looks.** A city page that takes enquiries the brand cannot fulfil is the case Google's doorway text describes: a page that leads somewhere less useful than promised. Taking such pages down is consistent with both the policy and the brand's promise.
- **Collect the city tag at the job.** Reviews and photos can only be shown by city if the job record stores city and neighbourhood and the customer's permission, from the first job.

### Gaps
- No source addresses a brand that subcontracts all work and how it should describe crews on city pages.
- No data on how quickly adding city-tagged reviews or photos changes a city page's ranking.
- Whether third-party review embeds are still available from the major review sites in late 2026 was not checked.
