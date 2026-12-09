# Launch cities: which Greater Houston cities and suburbs to launch in first (as of December 2026)

Research date: 2026-12-08. Scope: Harris, Fort Bend, Montgomery, Brazoria and Galveston counties.

**How to read the numbers (applies to every section)**

- **Census figures** are from the American Community Survey 2020-2024 5-year estimates (the latest release on Census Reporter on the research date), tables B01003 (population), B25003 (tenure), B19013 (median household income), B25077 (median value of owner-occupied homes) and B25034 (year structure built). Pulled through the Census Reporter API: [example call](https://api.censusreporter.org/1.0/data/show/latest?table_ids=B01003,B25003,B19013,B25077,B25034&geo_ids=16000US4856348). Human-readable profiles follow the pattern [censusreporter.org/profiles/16000US4856348-pearland-tx](https://censusreporter.org/profiles/16000US4856348-pearland-tx/).
- **Growth** is from the Census Bureau Population Estimates Program, Vintage 2025 (April 1, 2020 estimates base to July 1, 2025): [city file](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_48.csv), [county file](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/counties/totals/co-est2025-alldata.csv). The Bureau only publishes these for incorporated cities and counties. For unincorporated areas (Cypress, Spring, The Woodlands, Atascocita, Kingwood, Clear Lake, Memorial) the growth proxy is "share of housing units built 2020 or later" from ACS table B25034.
- **City limits understate several markets.** Katy city has 25,184 people but the four "Katy" ZIP codes have 413,575. Cypress, Kingwood, Clear Lake and Memorial are not census places at all. Where that matters, ZIP Code Tabulation Area (ZCTA) totals are given. Counts are summed across ZIPs; medians cannot be summed, so they are shown as the range across the ZIPs.
- **Search volumes** are Semrush US database, average monthly Google searches, pulled 2026-12-08 with the `phrase_these` report: [Semrush Keyword Overview](https://www.semrush.com/analytics/keywordoverview/?db=us). "No data" means Semrush returned no row for the keyword. "0" means Semrush has the keyword but reports volume below its floor. These are national-database volumes for a phrase, not searches made from inside the city.
- **Semrush units used (as reported by the tool):** 1,730 API units, the sum of the `usage.api_units` field on each of the three `execute_report` responses (820 + 540 + 370). Only the `phrase_these` report was used: three calls, 259 keywords submitted, 173 rows returned, which matches the listed price of 10 units per returned row. No actions and no historical data were used.
- **Was the 2,500-unit cap exceeded?** By the tool's usage field, no (1,730). By the remaining-balance field, it cannot be ruled out. The `api_units_left` figure read 48,780 after call 1, 47,790 after call 2 and 46,590 after call 3, so the shared account balance fell by 990 across my second call (reported usage 540) and by 1,200 across my third (reported usage 370). The balance before my first call was not seen. Other researchers were drawing on the same account at the same time, so those drops cannot be attributed to this work alone, but if they were all mine the true spend would be at least 3,010 units (820 + 990 + 1,200), over the cap. Semrush use was stopped after the third call and not resumed.

---

## 1. Population, owner-occupied housing, homeownership, income, home value and growth for each candidate area

### Takeaway
The largest pools of high-income owner-occupied homes outside Houston proper are the Katy area (93,149 owner-occupied units across four ZIPs), Spring area (80,226), Richmond/Rosenberg ZIPs (67,170), Cypress (55,196), Sugar Land ZIPs (43,888) and Pearland ZIPs (36,868). The fastest growth is in Fulshear, Iowa Colony, Manvel, Magnolia, Conroe, Katy and Tomball; the mature suburbs (Sugar Land, Pearland, Friendswood, Pasadena) are flat or shrinking in population but have high ownership and income.

### Cited Findings

**Table 1A. Core candidate areas.** Sources: ACS 2020-2024 5-year via [Census Reporter API](https://api.censusreporter.org/1.0/data/show/latest?table_ids=B01003,B25003,B19013,B25077,B25034&geo_ids=16000US4835000); growth from [Census Vintage 2025 city estimates](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_48.csv). "Built 2020+" is the share of all housing units built 2020 or later (ACS 2020-2024).

| Area | Geography used | Population (ACS 2020-24) | Owner-occupied units | Home-ownership rate | Median household income | Median home value | Pop. growth Apr 2020 to Jul 2025 (2025 pop.) | Built 2020+ |
|---|---|---|---|---|---|---|---|---|
| Houston | city | 2,328,253 | 391,519 | 42.1% | $64,813 | $277,800 | +4.2% (2,397,315) | 2.4% |
| Katy | city | 25,184 | 6,412 | 80.7% | $114,912 | $401,700 | +29.7% (28,373) | 11.0% |
| Katy area | ZIPs 77449, 77450, 77493, 77494 | 413,575 | 93,149 | 71.1% | $87,808 to $148,720 | $255,900 to $476,200 | not published for ZIPs | 8.3% |
| Cinco Ranch | CDP | 18,611 | 4,502 | 74.2% | $161,972 | $475,600 | not published | 1.6% |
| Sugar Land | city | 110,016 | 30,887 | 80.3% | $136,217 | $430,200 | -3.0% (107,726) | 0.7% |
| Sugar Land area | ZIPs 77478, 77479, 77498 | 168,209 | 43,888 | 77.9% | $100,950 to $156,735 | $302,600 to $478,300 | not published | 1.3% |
| Pearland | city | 127,514 | 33,855 | 76.2% | $118,842 | $356,300 | +1.8% (129,930) | 2.2% |
| Pearland area | ZIPs 77581, 77584 | 142,397 | 36,868 | 74.9% | $111,139 to $121,872 | $338,000 to $365,300 | not published | 1.6% |
| The Woodlands | CDP | 121,002 | 31,948 | 72.5% | $140,701 | $511,700 | not published | 2.5% |
| Cypress | ZIPs 77429, 77433 (no census place exists) | 212,884 | 55,196 | 81.3% | $119,191 to $143,934 | $369,000 to $409,400 | not published | 5.6% |
| Spring | CDP | 68,580 | 16,617 | 74.4% | $88,997 | $231,500 | not published | 5.7% |
| Spring area | ZIPs 77373, 77379, 77386, 77388, 77389 | 324,035 | 80,226 | 74.1% | $88,617 to $140,683 | $231,400 to $417,500 | not published | 4.5% |
| League City | city | 116,215 | 32,090 | 74.7% | $121,099 | $360,000 | +4.9% (119,905) | 2.2% |
| Friendswood | city | 41,030 | 11,543 | 77.2% | $126,508 | $420,100 | +0.6% (41,319) | 1.8% |
| Missouri City | city | 76,558 | 22,367 | 81.8% | $94,390 | $311,400 | +4.2% (77,327) | 4.4% |
| Missouri City south / Sienna | ZIP 77459 | 84,221 | 24,297 | 85.2% | $129,151 | $386,900 | not published | 7.3% |
| Richmond | city | 12,582 | 2,543 | 53.5% | $50,337 | $231,500 | +15.0% (13,389) | 0.1% |
| Rosenberg | city | 40,646 | 8,234 | 54.4% | $65,668 | $219,100 | +11.6% (42,701) | 5.1% |
| Richmond/Rosenberg area | ZIPs 77406, 77407, 77469, 77471 | 273,388 | 67,170 | 75.1% | $73,186 to $141,869 | $237,700 to $406,300 | not published | 9.0% |
| Humble | city | 16,521 | 2,321 | 38.8% | $57,011 | $216,400 | -1.9% (16,484) | 1.0% |
| Atascocita | CDP | 99,354 | 26,895 | 82.5% | $118,226 | $307,400 | not published | 9.7% |
| Humble/Atascocita area | ZIPs 77338, 77346, 77396 | 189,304 | 43,507 | 68.1% | $64,755 to $122,241 | $233,300 to $317,800 | not published | 6.8% |
| Kingwood | ZIPs 77339, 77345 (part of Houston city) | 72,455 | 18,168 | 66.6% | $84,102 to $150,742 | $297,500 to $393,600 | not published | 1.6% |
| Pasadena | city | 149,433 | 26,999 | 54.5% | $64,927 | $209,600 | -2.2% (148,539) | 1.3% |
| Clear Lake / Webster | ZIPs 77058, 77059, 77062, 77598 | 88,250 | 19,590 | 50.5% | $60,977 to $161,944 | $240,700 to $416,700 | not published | 2.2% |
| Webster | city | 12,366 | 1,344 | 22.4% | $61,264 | $281,400 | +0.1% (12,507) | 3.4% |
| Alvin | city | 28,333 | 6,368 | 60.9% | $71,477 | $228,700 | +11.7% (30,115) | 3.5% |
| Alvin area | ZIP 77511 | 51,892 | 12,740 | 71.3% | $74,939 | $235,700 | not published | 3.1% |
| Manvel | city | 14,758 | 3,953 | 81.4% | $118,808 | $338,700 | +110.5% (20,699) | 24.8% |
| Manvel / Iowa Colony / Rosharon | ZIPs 77578, 77583 | 82,957 | 21,671 | 87.4% | $119,287 to $134,016 | $338,100 to $377,900 | not published | 16.4% |
| Iowa Colony | city | 12,891 | 4,025 | 96.4% | $144,092 | $405,700 | +152.8% (20,503) | 15.9% |
| Tomball | city | 13,655 | 2,708 | 51.9% | $78,562 | $364,300 | +28.1% (15,768) | 11.3% |
| Tomball area | ZIPs 77375, 77377 | 113,991 | 28,566 | 74.9% | $102,488 to $129,327 | $332,300 to $378,200 | not published | 7.4% |
| Conroe | city | 102,360 | 21,737 | 54.5% | $76,206 | $309,600 | +33.0% (119,564) | 9.4% |
| Baytown | city | 85,205 | 16,191 | 52.3% | $59,910 | $197,300 | +1.2% (86,561) | 1.9% |
| Fulshear | city | 34,868 | 8,984 | 90.0% | $187,035 | $572,700 | +297.3% (64,630) | 19.7% |
| Fulshear area | ZIP 77441 | 41,324 | 11,435 | 92.0% | $184,390 | $582,000 | not published | 17.2% |
| Bellaire | city | 17,206 | 5,348 | 87.9% | $244,015 | $1,037,500 | +1.3% (17,434) | 3.0% |
| West University Place | city | 14,982 | 4,812 | 93.3% | $250,000+ (top-coded) | $1,472,000 | +0.7% (15,158) | 1.3% |
| Memorial area | ZIPs 77024, 77079 (Houston plus Memorial Villages) | 75,564 | 17,830 | 56.0% | $101,995 to $136,149 | $679,900 to $1,127,500 | not published | 1.7% |
| Lake Jackson | city | 27,974 | 6,615 | 61.7% | $90,938 | $250,100 | -1.3% (27,803) | 1.4% |
| Angleton | city | 19,972 | 5,298 | 67.0% | $86,712 | $212,900 | +9.7% (21,295) | 2.2% |

**Table 1B. Additional areas checked (same sources).**

| Area | Geography | Population | Owner-occupied units | Ownership rate | Median HH income | Median home value | Growth 2020 to 2025 | Built 2020+ |
|---|---|---|---|---|---|---|---|---|
| Deer Park | city | 33,967 | 9,399 | 78.3% | $100,382 | $264,600 | -0.7% (34,282) | 0.2% |
| La Porte | city | 36,730 | 9,473 | 71.1% | $80,753 | $234,600 | +8.1% (37,983) | 3.7% |
| Seabrook | city | 13,768 | 3,967 | 66.3% | $102,726 | $350,000 | +2.5% (13,974) | 1.2% |
| Dickinson | city | 21,753 | 5,541 | 71.8% | $91,779 | $278,000 | +2.3% (21,908) | 3.3% |
| Texas City | city | 55,364 | 12,348 | 56.5% | $68,776 | $217,300 | +15.2% (59,733) | 4.8% |
| Galveston | city | 53,424 | 11,654 | 46.2% | $55,631 | $326,000 | -0.1% (53,636) | 0.8% |
| Santa Fe | city | 12,901 | 3,816 | 81.3% | $99,190 | $325,800 | +9.4% (13,913) | 2.0% |
| Stafford | city | 16,033 | 2,767 | 55.4% | $53,497 | $189,300 | +3.6% (18,043) | 0.7% |
| Fresno | CDP | 24,560 | 6,434 | 78.9% | $91,264 | $243,500 | not published | 1.7% |
| Pecan Grove | CDP | 24,272 | 7,564 | 92.5% | $131,937 | $383,500 | not published | 5.4% |
| Mission Bend | CDP | 36,586 | 8,299 | 76.9% | $67,282 | $233,800 | not published | 0.3% |
| Magnolia | city | 4,068 | 1,037 | 64.1% | $78,605 | $322,800 | +169.6% (8,095) | 22.4% |
| Magnolia area | ZIPs 77354, 77355 | 77,747 | 21,636 | 81.1% | $102,066 to $112,504 | $341,300 to $397,300 | not published | 8.2% |
| Conroe area | ZIPs 77301 to 77304 | 132,394 | 31,056 | 64.0% | $66,475 to $84,673 | $218,600 to $355,300 | not published | 11.6% |
| The Woodlands area | ZIPs 77380, 77381, 77382, 77384, 77385 | 161,431 | 40,158 | 63.7% | $88,562 to $162,384 | $327,100 to $566,500 | not published | 4.5% |
| Baytown area | ZIPs 77520, 77521, 77523 | 135,579 | 29,293 | 61.6% | $54,278 to $124,188 | $150,700 to $372,100 | not published | 6.5% |
| Lake Jackson / Angleton | ZIPs 77566, 77515 | 64,334 | 16,743 | 69.8% | $88,787 to $92,586 | $226,200 to $262,500 | not published | 2.8% |
| Bellaire / West U | ZIPs 77401, 77005 | 46,087 | 12,560 | 78.0% | $229,267 to $243,750 | $1,036,800 to $1,395,100 | not published | 2.4% |
| Memorial Villages (Bunker Hill, Piney Point, Hunters Creek) | 3 cities | 11,316 combined | 3,743 combined | 97% to 100% | $250,000+ (top-coded) | $2,000,000+ (top-coded) | +1.0% to +2.4% | 0.7% to 4.9% |

**Table 1C. County context.** Sources: ACS 2020-2024 via [Census Reporter API](https://api.censusreporter.org/1.0/data/show/latest?table_ids=B01003,B25003,B19013,B25077,B25034&geo_ids=05000US48201,05000US48157,05000US48339,05000US48039,05000US48167); growth from [Census Vintage 2025 county estimates](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/counties/totals/co-est2025-alldata.csv).

| County | Population (ACS 2020-24) | Owner-occupied units | Ownership rate | Median HH income | Median home value | 2025 pop. estimate | Growth Apr 2020 to Jul 2025 | Growth Jul 2024 to Jul 2025 |
|---|---|---|---|---|---|---|---|---|
| Harris | 4,838,303 | 961,437 | 54.7% | $74,983 | $276,600 | 5,045,026 | +6.7% | +1.0% |
| Fort Bend | 893,767 | 225,271 | 77.0% | $114,041 | $374,500 | 975,191 | +18.3% | +2.5% |
| Montgomery | 684,432 | 177,657 | 71.8% | $97,701 | $346,200 | 781,194 | +25.9% | +4.0% |
| Brazoria | 391,255 | 99,275 | 74.1% | $97,993 | $301,600 | 419,080 | +12.6% | +1.9% |
| Galveston | 358,990 | 95,138 | 67.6% | $86,105 | $314,600 | 372,207 | +6.1% | +1.3% |

- Houston-area master-planned communities are where new owner-occupied homes are being added. RCLCO's 2025 Top 50 list (reported January 8, 2026) had ten Houston-area communities: Sunterra, Katy (rank 5, 1,024 sales); Tamarron, Katy (9, 974); a Howard Hughes community not named in the article (11, 812); Anniston, Katy (12, 775); The Grand Prairie, Hockley (17, 639); Meridiana, Rosharon (24, 527); Sienna, Missouri City (38, 432); Elyson, Katy (41, 413); Lago Mar, Texas City (46, 380); Jordan Ranch, Fulshear (50, 361) — [Houston Agent Magazine, Jan 8 2026](https://houstonagentmagazine.com/2026/01/08/sunterra-houstons-top-selling-mpc/)
- RCLCO's mid-year 2026 list (reported August 4, 2026) had nine Houston-area communities: Tamarron, Katy (rank 6, 594 sales, +16%); Bridgeland, Cypress (9, 500, +14%); Sunterra, Katy (10, 450, -17%); Anniston (18, 313); Meridiana (24, 276); The Grand Prairie (35, 259); Elyson (43, 227); Sienna (46, 223); Jordan Ranch (49, 207) — [Houston Agent Magazine, Aug 4 2026](https://houstonagentmagazine.com/2026/08/04/tamarron-houston-top-selling-mpc-mid-year-2026/)

### Inferences
- Ranked by owner-occupied homes with median household income above $110,000, the strongest "ability to pay at scale" areas are Katy area, Cypress, Sugar Land, The Woodlands, Pearland, League City, Atascocita, Missouri City south/Sienna (77459), Manvel/Iowa Colony/Rosharon, Friendswood and Fulshear.
- Houston proper has the most owner-occupied homes in absolute terms (391,519) but the lowest ownership rate of any large candidate (42.1%) and a median income about half that of the affluent suburbs. It is a volume market, not a high-ticket one, and very uneven by neighborhood.
- Humble, Richmond, Rosenberg, Webster and Tomball as incorporated cities are small and renter-heavy. The homeowner market that uses those names lies in the unincorporated ZIPs around them (Atascocita, Pecan Grove and the 77406/77407 master-planned communities, Clear Lake, the 77375/77377 Tomball ZIPs).
- Bellaire, West University and Memorial have the highest home values in the metro but small owner-occupied counts (5,348, 4,812 and 17,830).
- Manvel, Iowa Colony and Fulshear ACS figures lag reality: the 2025 population estimates (20,699, 20,503 and 64,630) are well above the 2020-2024 ACS averages (14,758, 12,891 and 34,868), so owner-occupied counts there are understated.
- New-build areas (Manvel, Iowa Colony, Fulshear, 77493 Katy at 23.3% built 2020+) have clean driveways and siding today. Demand for cleaning typically builds after several years of mildew and HOA inspection cycles. This is an inference; no source quantifies cleaning demand by home age.

### Gaps
- The ACS 2021-2025 5-year release was not checked; the 2020-2024 release was the latest on Census Reporter on 2026-12-08.
- No official population growth figures exist for unincorporated areas or ZIPs. The "built 2020+" proxy measures new housing, not population change.
- Sienna CDP could not be retrieved (the API rejected the place ID). ZIP 77459 is used as the proxy and it also covers part of Missouri City.
- ZIP-to-community assignments are my approximation of postal areas, not official boundaries. Kingwood, Clear Lake and Memorial figures include some homes outside those communities and exclude some inside.
- Greater Houston Partnership data and John Burns rankings were not retrieved.

---

## 2. Monthly search volume for "pressure washing [city]", "power washing [city]", "house washing [city]" and "driveway cleaning [city]"

### Takeaway
City-modified search demand is small everywhere and concentrated in the north and west: Houston (about 1,730 a month across the four main variants), The Woodlands (660), Katy (580), Spring (530 on the "tx" variants), Conroe (460), Sugar Land (360), Pearland (340), Cypress (320), League City (250) and Tomball (240). The owner's home area is thin: Alvin 30, Manvel 20, with Lake Jackson, Angleton and West University returning no data at all.

### Cited Findings

**Table 2A. Core variants.** Source: [Semrush Keyword Overview, US database](https://www.semrush.com/analytics/keywordoverview/?db=us), pulled 2026-12-08. KD = Semrush keyword difficulty (0 to 100) for "pressure washing [city]" / "pressure washing [city] tx". "Core total" sums the four pressure/power variants that returned data.

| Area | pressure washing [city] | pressure washing [city] tx | power washing [city] | power washing [city] tx | Core total | house washing [city] | driveway cleaning [city] | KD (bare / tx) |
|---|---|---|---|---|---|---|---|---|
| Houston | 720 | 390 | 480 | 140 | 1,730 | 260 | 70 | 42 / 42 |
| The Woodlands | 170 | 260 | 140 | 90 | 660 | 20 | 10 | 24 / 16 |
| Katy | 170 | 170 | 170 | 70 | 580 | 50 | no data | 34 / 15 |
| Spring | 260 (ambiguous) | 320 | 170 (ambiguous) | 210 | 530 (tx only) | 20 (tx) | no data | 8 / 22 |
| Conroe | 90 | 260 | 90 | 20 | 460 | 0 | no data | 5 / 22 |
| Sugar Land | 140 | 110 | 90 | 20 | 360 | no data | 0 | 38 / 12 |
| Pearland | 110 | 50 | 90 | 90 | 340 | 10 | no data | 5 / 2 |
| Cypress | 90 | 90 | 70 | 70 | 320 | 30 (tx) | 0 (tx) | 8 / 3 |
| League City | 110 | 70 | 30 | 40 | 250 | 10 | 10 | 15 / 12 |
| Tomball | 30 | 210 | 0 | 0 | 240 | no data | no data | 8 / 3 |
| Magnolia | 20 (ambiguous) | 170 | no data | 0 | 170 (tx only) | not queried | not queried | 0 / 20 |
| Missouri City | 40 | 50 | 20 | 30 | 140 | no data | no data | 3 / 7 |
| Kingwood | 40 | 50 | 20 | 20 | 130 | no data | no data | 52 / 35 |
| Friendswood | 70 | 50 | 0 | 0 | 120 | 0 | no data | 8 / 11 |
| Galveston | 20 | 40 | 20 | 20 | 100 | not queried | not queried | 0 / 12 |
| Clear Lake | 50 | 20 | 20 | 0 | 90 | no data | no data | 4 / 0 |
| Baytown | 40 | 30 | 20 | no data | 90 | no data | no data | 9 / 0 |
| Humble | no data | 30 | 20 | 20 | 70 | no data | no data | no data / 22 |
| Pasadena | 40 (ambiguous) | 40 | 20 (ambiguous) | 0 | 40 (tx only) | no data | no data | 12 / 13 |
| Bellaire | 20 | 20 | 0 | not queried | 40 | no data | no data | 0 / 0 |
| Alvin | 30 | no data | no data | no data | 30 | no data | no data | 0 / no data |
| Deer Park | 30 | 0 | 0 | not queried | 30 | not queried | not queried | 0 / 0 |
| Richmond | 210 (ambiguous) | 10 | 90 (ambiguous) | 20 | 30 (tx only) | no data | no data | 8 / 0 |
| Manvel | 20 | no data | no data | not queried | 20 | no data | no data | 0 / no data |
| Fulshear | 20 | 0 | 0 | not queried | 20 | no data | no data | 0 / 0 |
| Rosenberg | 10 | no data | 10 | not queried | 20 | no data | no data | 0 / no data |
| Webster | 0 | 0 | 20 | not queried | 20 | not queried | not queried | 0 / 0 |
| Dickinson | 20 | 20 | 0 | not queried | 40 | not queried | not queried | 0 / 0 |
| Stafford | 10 | 10 | 0 | not queried | 20 | not queried | not queried | 0 / 0 |
| Atascocita | 0 | 0 | no data | not queried | 0 | not queried | not queried | 0 / 0 |
| Texas City | 0 | 0 | 0 | not queried | 0 | not queried | not queried | 0 / 0 |
| Angleton | 0 | no data | no data | not queried | 0 | not queried | not queried | 0 / no data |
| Lake Jackson | no data | no data | no data | not queried | no data | no data | no data | no data |
| West University | no data | not queried | no data | not queried | no data | not queried | not queried | no data |
| Memorial | no data | not queried | 0 | not queried | no data | not queried | not queried | no data |
| La Porte | no data | no data | no data | not queried | no data | not queried | not queried | no data |

- "Ambiguous" marks bare keywords that match other places or meanings in a national database: "spring" (the season), "richmond" (Richmond, Virginia), "pasadena" (Pasadena, California), "magnolia". Semrush confirms this directly: "pressure washing richmond" is 210 but "pressure washing richmond tx" is 10 and "pressure washing richmond texas" is 0 — [Semrush](https://www.semrush.com/analytics/keywordoverview/?db=us)
- Other Houston-level terms (monthly): "pressure washing services houston" 320; "roof cleaning houston" 210; "pressure washing houston texas" 110; "house pressure washing houston" 110; "pressure washing company houston" 90; "driveway pressure washing houston" 50; "soft washing houston" 30; "residential pressure washing houston" 20; "pressure washing companies houston" 10 — [Semrush](https://www.semrush.com/analytics/keywordoverview/?db=us)
- Other suburb terms that returned volume: "roof cleaning cypress tx" 110; "pressure washing katy texas" 90; "pressure washing services katy" 70; "roof cleaning sugar land" 50; "roof cleaning pearland" 50; "roof cleaning the woodlands" 50; "soft washing the woodlands" 50; "pressure washing porter tx" 40; "roof cleaning katy" 30; "roof cleaning conroe" 30; "pressure washing services spring tx" 30; "pressure washing river oaks" 30; "pressure washing montgomery tx" 30; "pressure washing humble texas" 30; "power washing missouri city tx" 30; "pressure washing seabrook" 20; "pressure washing willis tx" 20; "pressure washing west houston" 20; "pressure washing services" for Sugar Land, Pearland and League City 20 each; "pressure washing cinco ranch" 10 — [Semrush](https://www.semrush.com/analytics/keywordoverview/?db=us)
- Neighborhood and master-planned-community names mostly returned nothing: no data for "pressure washing" plus bridgeland, clear lake city, memorial houston, west university place, houston heights, new caney, iowa colony, rosharon, brookshire, santa fe tx, la porte tx; volume 0 for sienna, crosby tx, texas city tx, deer park tx — [Semrush](https://www.semrush.com/analytics/keywordoverview/?db=us)
- Cost-per-click, where Semrush reports one, runs about $5 to $16 for suburb terms: "pressure washing cypress" $15.67, "pressure washing spring tx" $14.45, "pressure washing conroe tx" $13.26, "pressure washing sugar land" $11.68, "pressure washing the woodlands" $10.07, "pressure washing katy" $9.61, "pressure washing houston" $9.27, "pressure washing friendswood" $9.22, "pressure washing league city" $7.60, "pressure washing pearland" $6.54 — [Semrush](https://www.semrush.com/analytics/keywordoverview/?db=us)

**Table 2B. Core totals summed by drive-time cluster** (clusters defined in section 6; arithmetic on Table 2A, same source).

| Cluster | Areas summed | Core total per month |
|---|---|---|
| North (Montgomery County / Spring) | The Woodlands 660, Spring 530, Conroe 460, Tomball 240, Magnolia 170 | 2,060 |
| Houston proper | Houston | 1,730 |
| West / Fort Bend | Katy 580, Sugar Land 360, Missouri City 140, Richmond 30, Rosenberg 20, Fulshear 20 | 1,150 |
| South / Bay Area | Pearland 340, League City 250, Friendswood 120, Clear Lake 90, Alvin 30, Manvel 20 | 850 |
| Northwest | Cypress | 320 |
| Northeast | Kingwood 130, Humble 70, Atascocita 0 | 200 |
| East | Baytown 90, Pasadena 40, Deer Park 30 | 160 |
| Far south Brazoria | Lake Jackson, Angleton | 0 / no data |

### Inferences
- City-name search is a small channel in every suburb. Even the best suburb (The Woodlands) shows about 660 searches a month across four variants. Most demand is likely typed as "near me" or shown in the map pack, which city pages do not capture directly. No "near me" volumes by city exist in Semrush.
- "Pressure washing" outdraws "power washing" in almost every area, and "house washing" and "driveway cleaning" with a city name are close to zero outside Houston. City pages should lead with "pressure washing [city]" and treat the others as secondary terms on the same page.
- The "tx" variant carries more volume than the bare name in the north (The Woodlands, Spring, Conroe, Tomball, Magnolia). Page titles there should include "TX".
- The south cluster has roughly 40% of the north's city-name search volume but far lower keyword difficulty (Pearland 5 / 2, Friendswood 8 / 11, League City 15 / 12, Alvin 0, Manvel 0 versus The Woodlands 24 / 16, Spring 22, Conroe 22).

### Gaps
- Semrush volumes below about 10 a month are reported as 0 or missing, so the smallest areas cannot be ranked against each other.
- "Driveway cleaning" and "house washing" were queried for 24 areas; most returned no data. "Not queried" cells were left out to stay inside the budget.
- No Google Keyword Planner or Google Search Console data was available to cross-check Semrush.
- Seasonality was not pulled (no historical data allowed).

---

## 3. How many pressure washing companies operate in each area, and is the map pack dominated or open?

### Takeaway
Directory counts show supply is deepest in and immediately around Houston and thins sharply to the south and east: Thumbtack reports 242 five-star power washers for Houston, 203 for Missouri City, 103 for Sugar Land and 80 for Pearland, but only 28 for Friendswood, 8 for Rosenberg, 7 for Lake Jackson and 6 for Angleton. The Google map pack itself could not be read, so whether a few heavily reviewed companies dominate each pack is not established; the best available proxy (Semrush keyword difficulty) points to Kingwood, Houston, Sugar Land and Katy as the hardest organic markets and the south suburbs as the most open.

### Cited Findings

**Table 3A. Thumbtack city pages, fetched 2026-12-08.** "Five-star pros" is the number in Thumbtack's sentence "There are N five star Power Washers in [city], TX on Thumbtack". "Shown" is the number in "Check out N power washers in your area".

| City | Five-star pros | Shown | Main listings with under 10 reviews or "New" | Source |
|---|---|---|---|---|
| Houston | 242 | 15 | 2 of 5 | [Thumbtack Houston](https://www.thumbtack.com/tx/houston/pressure-washing/) |
| Missouri City | 203 | 15 | 5 of 8 | [Thumbtack Missouri City](https://www.thumbtack.com/tx/missouri-city/pressure-washing/) |
| Sugar Land | 103 | 13 | 4 of 6 | [Thumbtack Sugar Land](https://www.thumbtack.com/tx/sugar-land/pressure-washing/) |
| Pearland | 80 | 11 | 4 of 6 | [Thumbtack Pearland](https://www.thumbtack.com/tx/pearland/pressure-washing/) |
| Conroe | 55 | 12 | 3 of 7 | [Thumbtack Conroe](https://www.thumbtack.com/tx/conroe/pressure-washing/) |
| League City | 48 | 7 | 3 of 4 | [Thumbtack League City](https://www.thumbtack.com/tx/league-city/pressure-washing/) |
| Baytown | 36 | 4 | 1 of 3 | [Thumbtack Baytown](https://www.thumbtack.com/tx/baytown/pressure-washing/) |
| Friendswood | 28 | 7 | 3 of 4 | [Thumbtack Friendswood](https://www.thumbtack.com/tx/friendswood/pressure-washing/) |
| Pasadena | 23 | 7 | 2 of 4 | [Thumbtack Pasadena](https://www.thumbtack.com/tx/pasadena/pressure-washing/) |
| Bellaire | 21 | 14 | 3 of 7 | [Thumbtack Bellaire](https://www.thumbtack.com/tx/bellaire/pressure-washing/) |
| Deer Park | 11 | 7 | 2 of 4 | [Thumbtack Deer Park](https://www.thumbtack.com/tx/deer-park/pressure-washing/) |
| Rosenberg | 8 | 9 | 5 of 6 | [Thumbtack Rosenberg](https://www.thumbtack.com/tx/rosenberg/pressure-washing/) |
| Lake Jackson | 7 | 3 | 2 of 3 | [Thumbtack Lake Jackson](https://www.thumbtack.com/tx/lake-jackson/pressure-washing/) |
| Angleton | 6 | 5 | 2 of 3 | [Thumbtack Angleton](https://www.thumbtack.com/tx/angleton/pressure-washing/) |

- The same few metro-wide pros fill the top of nearly every suburb page. Dillon's Pressure Washing (Houston; 4.9, 35 reviews, 41 hires, Top Pro) appeared on 12 of 14 pages; Great8Suds (Fresno; 1 review) on 14 of 14; M&A Pressure Washing LLC (Angleton; 8 reviews) on 10; PrimeLine Pressure Washing (10 reviews) on 6; Glow Up Pressure Washing LLC (Houston; 4.9, 83 reviews, 104 hires, Top Pro) on 4 — Thumbtack pages in Table 3A, e.g. [Pearland](https://www.thumbtack.com/tx/pearland/pressure-washing/), [Angleton](https://www.thumbtack.com/tx/angleton/pressure-washing/)
- The highest Thumbtack review count seen on any Houston-area main listing was 83 (Glow Up Pressure Washing LLC) — [Thumbtack Houston](https://www.thumbtack.com/tx/houston/pressure-washing/)
- Angi states 44 "highly-rated local pressure washers" for Humble and 28 for Fulshear (the Fulshear page shows reviews from 2012 to 2017 and looks stale) — [Angi Humble](https://www.angi.com/companylist/us/tx/humble/pressure-washing.htm), [Angi Fulshear](https://www.angi.com/companylist/us/tx/fulshear/pressure-washing.htm)
- Search-result summaries of Angi pages reported 23 highly-rated local pressure washers for Pearland and 33 for League City; these came from search snippets, not a direct page read (Angi blocks direct fetches) — [Angi Pearland](https://www.angi.com/companylist/us/tx/pearland/pressure-washing.htm), [Angi League City](https://angi.com/companylist/us/tx/league-city/pressure-washing.htm)
- On Angi, the same established companies top most suburb lists: Perfect Powerwash of Texas (4.9, 197 reviews, in business since 2012) on the Manvel, Alvin, Sugar Land and League City results; Kelly's Pressuring (4.9, 187 reviews) on Katy, The Woodlands, Kingwood, Humble and Richmond; Reads Pressure Washing / Soft Wash (4.8 to 4.9, 131 to 147 reviews) on Cypress, Spring, Kingwood and Tomball — [Angi Manvel](https://www.angi.com/companylist/us/tx/manvel/pressure-washing.htm), [Angi Katy](https://www.angi.com/companylist/us/tx/katy/pressure-washing.htm), [Angi Cypress](https://www.angi.com/companylist/us/tx/cypress/pressure-washing.htm), [Angi Tomball](https://www.angi.com/companylist/us/tx/tomball/pressure-washing.htm)
- Below those leaders, Angi lists many companies with small review counts: Cypress has Ray Garcia's Pressure Washing Service (4.8, 46), F B Pressure Washing (5.0, 18), Hummingbird Soft Washing (5.0, 13), Hydro Wash Pros (5.0, 11), Mr. Sunshine Pressure Washing (4.9, 9), Absolute Pressure Washing (5.0, 2); Spring has Second LOOK Power Wash (5.0, 34) and Mccarthy Power Washing Services (4.9, 28) — [Angi Cypress](https://www.angi.com/companylist/us/tx/cypress/pressure-washing.htm), [Angi Spring](https://www.angi.com/companylist/us/tx/spring/pressure-washing.htm)
- BBB's "pressure washing" category is not a usable local count. It returned 562 results "near Pearland", and the first 15 were mostly Houston, Missouri City, Rosenberg and Katy firms including painters and roofers. Other BBB city pages showed 700 (Katy), 743 (Spring), 632 (Sugar Land) and 435 (Friendswood) — [BBB Pearland](https://www.bbb.org/us/tx/pearland/category/pressure-washing), [BBB Katy](https://bbb.org/us/tx/katy/category/pressure-washing), [BBB Spring](https://bbb.org/us/tx/spring/category/pressure-washing)
- Franchise and multi-service brands with local pressure washing pages seen in results: Squeegee Squad (Cypress, Sugar Land), Window Genie (North Houston, Clear Lake), Window Hero West Houston, Mr. Handyman (Cinco Ranch / South Katy / West Houston), Five Star Painting (Pearland, The Woodlands) — [Squeegee Squad Cypress](https://squeegeesquad.com/houston-tx/areas-served/cypress-tx/residential-pressure-washing/), [Window Genie North Houston](https://www.windowgenie.com/north-houston/pressure-washing-north-houston/), [Mr. Handyman Cinco Ranch](https://www.mrhandyman.com/cinco-ranch-south-katy-west-houston/power-washing), [Five Star Painting Pearland](https://fivestarpainting.com/pearland/residential/pressure-washing)
- Semrush keyword difficulty for "pressure washing [city]" (bare / tx), highest to lowest: Kingwood 52 / 35; Houston 42 / 42; Sugar Land 38 / 12; Katy 34 / 15; The Woodlands 24 / 16; Spring 8 / 22; Conroe 5 / 22; Humble no data / 22; League City 15 / 12; Friendswood 8 / 11; Cypress 8 / 3; Tomball 8 / 3; Pearland 5 / 2; Missouri City 3 / 7; Alvin, Manvel, Fulshear, Bellaire 0 — [Semrush](https://www.semrush.com/analytics/keywordoverview/?db=us)
- Semrush paid "competitive density" (0 to 1, advertiser competition) is highest in the south-side suburbs: Friendswood 0.98; "power washing league city" 0.98; Stafford 0.93; "pressure washing league city tx" 0.81; Pearland 0.74; Kingwood 0.67; Manvel 0.63; Baytown 0.61; versus Houston 0.37, The Woodlands 0.29, Sugar Land 0.21 — [Semrush](https://www.semrush.com/analytics/keywordoverview/?db=us)
- Directory price benchmarks are nearly identical across suburbs: HomeAdvisor/Angi averages of $260 in Katy (typical $156 to $349), Spring ($156 to $363), Sugar Land ($171 to $395), League City ($175 to $330), Friendswood ($164 to $343), Cypress ($161 to $360) and Pearland ($167 to $332) — [HomeAdvisor Katy](https://www.homeadvisor.com/c.powerwashing.katy.TX.-14980.html), [HomeAdvisor Sugar Land](https://www.homeadvisor.com/c.powerwashing.Sugar_Land.TX.-14980.html), [Angi Pearland](https://www.angi.com/companylist/us/tx/pearland/pressure-washing.htm)

### Inferences
- Directory listings are metro-wide, not city-specific: a contractor in Angleton, Fresno or Conroe shows up on pages 30 to 60 miles away. The per-city counts are best read as "how many pros say they will drive here", which is exactly the supply measure that matters for a subcontractor model.
- Organic competition for city terms is low in the south (KD 0 to 15) and moderate in Houston, Katy, Sugar Land, The Woodlands and Kingwood (KD 24 to 52). Kingwood's KD of 52 on a 40-search keyword suggests one or more strongly optimized local sites there.
- High paid-competition scores with low keyword difficulty in Pearland, Friendswood and League City suggest advertisers are bidding there but few have built strong organic pages. That is an opening for city pages; it is a reading of two Semrush metrics, not an observed SERP.
- Uniform $260 averages across every suburb look like a shared directory model figure, not evidence that prices are the same everywhere.

### Gaps
- **Google Maps / map pack: not found.** Google Maps, Google local results, Yelp, HomeAdvisor, HomeGuide, Yellow Pages and Nextdoor all blocked automated reads (403, 404, bot challenge or empty shell). No Google review counts by city were collected, so "dominated by a few heavily reviewed companies or open" is unanswered for every area. This needs a manual check: search "pressure washing [city] tx" in Google Maps for each shortlisted city and record the top 3 pack names, review counts and how many listings have under 20 reviews.
- Thumbtack returned HTTP 404 for Katy, The Woodlands, Cypress, Spring, Richmond, Humble, Manvel, Tomball, Webster and Fulshear, so no Thumbtack counts exist for those. The Alvin page returned Dallas-Fort Worth pros and was discarded.
- Thumbtack pages rotate listings; a search-result title for Pearland showed "9 power washers" against 11 on the fetched page.
- Angi totals are inconsistent between pages (one summary reported about 1,430 pros for Tomball) and several pages are years old. Treat Angi counts as indicative only.
- No count of active Google Business Profiles in the pressure washing category by city was found from any source.

---

## 4. Where contractor supply is strongest: small owner-operators that are recruiting targets

### Takeaway
Small, lightly reviewed operators were found in every cluster, with the most names surfacing for Houston, the Katy / Sugar Land / Missouri City / Richmond belt and the Pasadena / Deer Park / Pearland / Friendswood belt. The far south (Angleton, Lake Jackson, Freeport) has very few listed operators, and Alvin and Manvel surfaced only a handful.

### Cited Findings

**Table 4A. Operators seen on directories with a home city, by cluster.** Home city is taken from the Thumbtack profile link or the Angi listing. Review counts are as shown on that directory on 2026-12-08. None of these were checked for insurance, crew size, a website or a Facebook-only presence.

| Cluster | Operators and home city (reviews where shown) | Sources |
|---|---|---|
| South / Brazoria / Bay Area | Zeal Power Washing, LLC (Alvin); Rescom Pressure Washing (Alvin listing; 4.9, 6 Angi reviews); Pressure Washing Texas (Alvin, Angi profile); JJM Power Washing, LLC (Manvel listing; 4.8, 11); M&A Pressure Washing LLC (Angleton; 5.0, 8 Thumbtack reviews); Squeeky Klean (Freeport); C5 HydroForce (Pearland); Texas Elite Remodeling & Services LLC (Pearland); GH Pressure Washing (Pearland, established 2016); Star Power Pressure Washing (Pearland); Pointman Pressure Washing (Friendswood); Prince Power Washing (Seabrook); Edward's Pressure Washing (serves League City, Friendswood, Pearland, Dickinson, Galveston); Bedrock Pressure Washing, LC Pressure Washing, Spencer's Power Washing, All-In-One Pressure Washing Services LLC (League City) | [Thumbtack Pearland](https://www.thumbtack.com/tx/pearland/pressure-washing/), [Thumbtack Angleton](https://www.thumbtack.com/tx/angleton/pressure-washing/), [Thumbtack Lake Jackson](https://www.thumbtack.com/tx/lake-jackson/pressure-washing/), [Thumbtack League City](https://www.thumbtack.com/tx/league-city/pressure-washing/), [Thumbtack Friendswood](https://www.thumbtack.com/tx/friendswood/pressure-washing/), [Angi Alvin](https://www.angi.com/companylist/us/tx/alvin/pressure-washing.htm), [Angi Manvel](https://www.angi.com/companylist/us/tx/manvel/pressure-washing.htm), [Angi League City](https://angi.com/companylist/us/tx/league-city/pressure-washing.htm) |
| East (Pasadena / Deer Park / La Porte) | JW Pressure Washing (Pasadena); JB Pressure Washing (Pasadena); DC Pressure Washing (Deer Park; 2 reviews); Antonio's Power Washing (Deer Park); Clayton's Exterior Cleaning (Deer Park); Cyclone Pressure Washing Company (La Porte) | [Thumbtack Pasadena](https://www.thumbtack.com/tx/pasadena/pressure-washing/), [Thumbtack Pearland](https://www.thumbtack.com/tx/pearland/pressure-washing/), [Thumbtack Friendswood](https://www.thumbtack.com/tx/friendswood/pressure-washing/), [Thumbtack Houston](https://www.thumbtack.com/tx/houston/pressure-washing/) |
| West / Fort Bend | Great8Suds (Fresno; 1 review); Porters Pressure Washing Service (Fresno); Troy's Exterior Cleaning (Missouri City); Swift Butler RE (Missouri City); AAA Houston Pressure Wash (Sugar Land); Revive Power Washing Services (Sugar Land); Aqua Clean Pressure Washing & Staining (Sugar Land); KDS Services (Sugar Land); Ilus Solutions (Stafford); Sweet Tea Patio Cleaning Company (Richmond); Webb's Pressure Washing Service, Inc (Richmond); Scrub Bros (Richmond-Rosenberg; 5.0, 6 Angi reviews); Fantastic Finish Pressure Washing (Rosenberg); Jonah's Pressure Washing (Needville); DG Wash, Texas Clean Co, Squeegee Bros Window Cleaning & Pressure Washing, Texas Touch Exterior Home Detailing, I & J Pressure Washing LLC, West Side Washers (Katy) | [Thumbtack Missouri City](https://www.thumbtack.com/tx/missouri-city/pressure-washing/), [Thumbtack Sugar Land](https://www.thumbtack.com/tx/sugar-land/pressure-washing/), [Thumbtack Rosenberg](https://www.thumbtack.com/tx/rosenberg/pressure-washing/), [Angi Katy](https://www.angi.com/companylist/us/tx/katy/pressure-washing.htm), [Thumbtack Texas Touch profile](https://www.thumbtack.com/tx/katy/pressure-washing/texas-touch-exterior-home-detailing/service/566658233232809994) |
| North (Spring / Woodlands / Conroe / Tomball) | Home Run Power Washing, Houston Premier Pressure Wash, See Clear (Spring); TH Pressure Washing, Hunter Force Pressure Washing Service, Diamond Pressure Washing (Spring, Angi profiles); RC Pressure Washing TX (Spring / Tomball); Kodi's Pressure Washing, Tomball Precision Wash LLC, LA Pressure Washers, Coastal Pressure Washing (Tomball); Operation Clean Freedom, Handyman & Sam (Conroe); Pro-Tec Pressure Washing (5.0, 13); 3rd Coast Pressure Washing (Montgomery) | [Thumbtack Conroe](https://www.thumbtack.com/tx/conroe/pressure-washing/), [Thumbtack Houston](https://www.thumbtack.com/tx/houston/pressure-washing/), [Angi Spring](https://www.angi.com/companylist/us/tx/spring/pressure-washing.htm), [Angi Tomball](https://www.angi.com/companylist/us/tx/tomball/pressure-washing.htm) |
| Northwest (Cypress / Hockley) | Kingdom Pressure Washing LLC / KingdomCleaningServices (Cypress); CJ Pressure Washing (Cypress); Trinity Pressure Washing (Cypress; 5 employees, 9 years in business per profile); Texas Premium Pressure Washing (Cypress; 5 stars from 20 Google reviews; opened early 2021); Cypress Pro Wash; Absolute Pressure Washing (2 Angi reviews); ABJ concrete & more (Hockley) | [Texas Premium Google listing](https://business.google.com/v/texas-premium-pressure-washing/01096869153517811391/a369/_), [Thumbtack CJ profile](https://www.thumbtack.com/tx/cypress/pressure-washing/cj-pressure-washing/service/560722656423165969), [Angi Cypress](https://www.angi.com/companylist/us/tx/cypress/pressure-washing.htm) |
| Northeast (Humble / Kingwood) | MONS Pressure Washing (Humble); DO It Right Pressure Washing (Kingwood); Under Pressure Power Washing (Huffman) | [Angi Humble](https://www.angi.com/companylist/us/tx/humble/pressure-washing.htm), [Angi Kingwood](https://www.angi.com/companylist/us/tx/kingwood/pressure-washing.htm) |
| Houston proper | FB Pressure Washing LLC; BEST Power Washing and Soft Washing; A1 Pressure Washing Tx, LLC; Kleaning America Power Washing; Boyd's Window & Pressure Washing; ACE PWM; Texas Forever Pressure Washing; Pressure Washing Etc; Clean Concepts; Triton Hydro Power; G&H Pressure Wash and Mobile Service; Big Tom's Discount Pressure Washing; LOVE Soft Wash; South Houston Pressure Pros; Superior Clean HTX; VHK (2.0, 1 review, not a target) | [Thumbtack Houston](https://www.thumbtack.com/tx/houston/pressure-washing/), [Thumbtack Missouri City](https://www.thumbtack.com/tx/missouri-city/pressure-washing/), [Thumbtack Sugar Land](https://www.thumbtack.com/tx/sugar-land/pressure-washing/) |

- On the suburb pages that loaded, between a quarter and five-sixths of main listings had under 10 reviews or were marked "New on Thumbtack": Rosenberg 5 of 6, League City 3 of 4, Friendswood 3 of 4, Missouri City 5 of 8, Pearland 4 of 6, Sugar Land 4 of 6, Lake Jackson 2 of 3, Angleton 2 of 3 — Table 3A sources, e.g. [Thumbtack Rosenberg](https://www.thumbtack.com/tx/rosenberg/pressure-washing/)
- Established operators that already cover the south side, and are less likely to need work but could be benchmark competitors: Perfect Powerwash of Texas (197 Angi reviews, since 2012), Dillon's Pressure Washing (35 Thumbtack reviews, 41 hires) — [Angi Manvel](https://www.angi.com/companylist/us/tx/manvel/pressure-washing.htm), [Thumbtack Pearland](https://www.thumbtack.com/tx/pearland/pressure-washing/)
- The playbook's recruiting profile is: clean record, a crew able to do a two-story house wash plus driveway in a day, general liability insurance with a certificate, spare schedule capacity (no website or Facebook-only is a positive signal), within roughly 30 minutes of launch ZIPs; target depth is 3 enrolled contractors per area, launch allowed with 1 to 2 — playbook file `/Users/georg/.claude/uploads/f40a20a1-74cb-40bd-90db-319ecc8878d5/32416148-Pressure Washington - brand playbook and keyword research.md`, Chapter 4.2 ([Notion source](https://app.notion.com/p/4024283627ef816db1f6e89f71bb555b))

### Inferences
- A contractor pool for the south cluster does not have to come from Alvin or Manvel themselves. Operators based in Pearland, Friendswood, League City, Pasadena, Deer Park, Fresno and Missouri City are all within about 30 minutes of most of that cluster (section 6), and those towns produced the most names.
- Missouri City's 203 five-star Thumbtack pros (second only to Houston) reflects its position between Houston, Sugar Land, Pearland and Fresno. It is the suburb where the most contractors say they will take work.
- Lake Jackson / Angleton has the thinnest supply (6 to 7 five-star pros, three named local operators) and no measurable search volume. Reaching 3 enrolled contractors there would be hardest.
- Directory presence skews toward operators who already do some marketing. The playbook's preferred targets (no website, Facebook-only) are under-represented in everything collected here.

### Gaps
- **Facebook groups, Facebook Marketplace, Nextdoor and Craigslist were not searched.** Nextdoor blocked the fetch, and Facebook requires login. These are the playbook's main channels for the no-website operators, so the list above is a floor, not a census.
- No data on which operators have a website, carry insurance, or have crew capacity. Each name needs a Google review and BBB check before a call, per the playbook.
- No official count of pressure washing businesses by city exists. Census business counts group pressure washing with other building services and were not pulled.
- Home cities come from directory profile links and may be mailing addresses.

---

## 5. HOA density and deed-restricted communities

### Takeaway
About 51% of occupied homes in the Houston region are in a property owners association, against about 30% statewide (Census American Housing Survey, 2023), so HOA pressure is a metro-wide driver. By count of registered associations, the densest candidate areas are the Katy ZIPs (232), Spring ZIPs (190), Conroe (151), Richmond/Rosenberg (120), Memorial (118), Sugar Land (112), Cypress (106), Tomball (97) and Pearland (94).

### Cited Findings
- "About 51% of occupied homes in the Houston region" were part of a property owners association in 2023, versus about 30% statewide, per the Census Bureau American Housing Survey as reported July 8, 2025 — [Community Impact](https://communityimpact.com/cy-fair-jersey-village/real-estate/what-is-a-homeowners-association-about-51-of-houston-area-homes-governed-by-hoas/)
- Texas had 22,900 community associations in 2024, third-highest in the US, covering 2.3 million homes (32%), per the Foundation for Community Association Research — [Community Impact](https://communityimpact.com/cy-fair-jersey-village/real-estate/what-is-a-homeowners-association-about-51-of-houston-area-homes-governed-by-hoas/)
- 247 HOAs were registered in the seven ZIP codes of Community Impact's Cypress / Cy-Fair coverage area, per the state registry — [Community Impact](https://communityimpact.com/cy-fair-jersey-village/real-estate/what-is-a-homeowners-association-about-51-of-houston-area-homes-governed-by-hoas/)
- The state registry (Texas Real Estate Commission HOA Management Certificate Database) lists 17,643 certificates statewide: 15,384 property owners associations and 2,259 condominium associations — [hoa.texas.gov](https://www.hoa.texas.gov/)
- Registered property owners associations (POA type, condos excluded) by county, queried 2026-12-08: Harris 2,756; Montgomery 478; Fort Bend 401; Galveston 235; Brazoria 140 — [TREC HOA Management Certificates open dataset](https://data.texas.gov/dataset/TREC-HOA-Management-Certificates/8auc-hzdi)

**Table 5A. Registered property owners associations by candidate area** (POA type, by ZIP on the certificate, queried 2026-12-08). Source: [TREC HOA Management Certificates open dataset](https://data.texas.gov/dataset/TREC-HOA-Management-Certificates/8auc-hzdi). The last column divides by owner-occupied units from section 1 (my arithmetic).

| Area (ZIPs) | Registered POAs | POAs per 1,000 owner-occupied units |
|---|---|---|
| Katy area (77449, 77450, 77493, 77494) | 232 | 2.5 |
| Spring area (77373, 77379, 77386, 77388, 77389) | 190 | 2.4 |
| Conroe (77301 to 77304) | 151 (112 of them in 77304) | 4.9 |
| Richmond / Rosenberg (77406, 77407, 77469, 77471) | 120 | 1.8 |
| Memorial (77024, 77079) | 118 | 6.6 |
| Sugar Land (77478, 77479, 77498) | 112 | 2.6 |
| Cypress (77429, 77433) | 106 | 1.9 |
| Tomball (77375, 77377) | 97 | 3.4 |
| Pearland (77581, 77584) | 94 | 2.5 |
| Baytown (77520, 77521, 77523) | 90 | 3.1 |
| The Woodlands (77380, 77381, 77382, 77384, 77385) | 79 | 2.0 |
| Magnolia (77354, 77355) | 72 | 3.3 |
| Humble / Atascocita (77338, 77346, 77396) | 69 | 1.6 |
| League City (77573) | 61 | 2.2 |
| Missouri City / Sienna (77459, 77489) | 57 | 1.6 |
| Friendswood (77546) | 56 | 3.8 |
| Clear Lake / Webster (77058, 77059, 77062, 77598) | 46 | 2.3 |
| Kingwood (77339, 77345) | 39 | 2.1 |
| Manvel / Iowa Colony / Rosharon (77578, 77583) | 36 | 1.7 |
| Bellaire / West U (77401, 77005) | 35 | 2.8 |
| Pasadena (77502 to 77506) | 29 | 1.2 |
| Alvin (77511) | 17 | 1.3 |
| Lake Jackson / Angleton / Clute (77566, 77515, 77531) | 14 | 0.8 |
| Fulshear (77441) | 13 | 1.1 |
| Deer Park (77536) | 5 | 0.5 |

- By the city name on the certificate, POA counts are: Houston 1,810; Katy 233; Spring 200; Conroe 176; Sugar Land 108; Cypress 105; Tomball 97; Pearland 96; Richmond 93; Magnolia 71; Baytown 68; Humble 67; League City 63; Friendswood 58; Missouri City 51; The Woodlands 47; Kingwood 34; Pasadena 29; Rosenberg 24; Manvel 17; Alvin 17; Fulshear 14; Angleton 8; Bellaire 7; Webster 5; Deer Park 5 — [TREC HOA Management Certificates open dataset](https://data.texas.gov/dataset/TREC-HOA-Management-Certificates/8auc-hzdi)
- Houston has no zoning; land use is governed by deed restrictions, which are enforced by property owners, HOAs or civic clubs, and in some cases the City Attorney — [City of Houston Legal Department deed restriction FAQ](https://www.houstontx.gov/legal/dr-faq)
- A Cypress-area HOA (Copperfield Place Village) told residents in October 2025 that "a large number of recent deed violations" related to mold and mildew, and that growth visible from the street on siding, painted trim, fences and porch railings can trigger violation notices — [My Neighborhood News, Oct 7 2025](https://myneighborhoodnews.com/preventing-mold-and-mildew-violations-in-copperfield-place-village-what-every-homeowner-should-know)
- A 2019 Houston Chronicle advice column covered a homeowner who received an HOA letter demanding the driveway be pressure washed for dirt and stains — [Houston Chronicle via PressReader, Feb 19 2019](https://www.pressreader.com/usa/houston-chronicle/20190219/281835759974049)
- A Spring / The Woodlands contractor runs a Google Business post headed "HOA Letters Are Coming – Avoid Fines and Keep Your Home Looking Its Best", showing local operators already market against HOA notices (contractor marketing, not independent evidence) — [RC Pressure Washing TX Google post](https://business.google.com/v/rc-pressure-washing-tx/011519359332954535020/29f1/_/lp/4799436584686633028/)
- The top-selling master-planned communities, all deed-restricted with mandatory associations, are concentrated in Katy (Sunterra, Tamarron, Anniston, Elyson), Cypress (Bridgeland), Hockley (The Grand Prairie), Rosharon / Iowa Colony (Meridiana), Missouri City (Sienna), Fulshear (Jordan Ranch) and Texas City (Lago Mar) — [Houston Agent Magazine, Jan 8 2026](https://houstonagentmagazine.com/2026/01/08/sunterra-houstons-top-selling-mpc/), [Houston Agent Magazine, Aug 4 2026](https://houstonagentmagazine.com/2026/08/04/tamarron-houston-top-selling-mpc-mid-year-2026/)

### Inferences
- Association counts understate HOA coverage where one large association covers a whole community. The Woodlands (79), Kingwood (39), Clear Lake (46), Fulshear (13) and Manvel / Iowa Colony (36) are almost entirely master-planned and deed-restricted even though their counts are modest. Counts overstate it where many small townhome and patio-home associations exist (Memorial at 6.6 per 1,000, inner Houston).
- Combining ownership rate, share of housing in master-planned communities and association counts, HOA-letter demand should be strongest in Katy, Cypress, Sugar Land, Missouri City / Sienna, The Woodlands, Spring, Pearland, League City, Friendswood, Atascocita, Kingwood, Fulshear and Manvel / Iowa Colony. It should be weakest in older, lower-ownership cities without mandatory associations: Pasadena, Deer Park, Baytown (older core), Alvin (city), Lake Jackson, Angleton, Humble (city).
- Within the south cluster, Pearland (94 POAs), League City (61) and Friendswood (56, the highest density in the cluster at 3.8 per 1,000 owner-occupied units) carry the HOA-driven demand; Alvin (17) carries little.

### Gaps
- No source gives the share of homes in an HOA by city or ZIP. The 51% figure is for the whole Houston metro.
- The registry ZIP may be the association's mailing or management-company address, not the subdivision. ZIP 77304 in Conroe holds 112 of that area's 151 and likely reflects a management company address; ZIP 77268, a Houston PO-box ZIP, holds 51. Treat area counts as directional.
- No data was found on how many violation letters HOAs send for dirty driveways, roofs or siding, or how often they lead to a paid cleaning. The link between HOA letters and demand rests on one HOA notice, one advice column and contractor marketing.
- Not all associations have filed a certificate, so the registry is incomplete.

---

## 6. Geographic clusters: which areas one set of contractors can cover within 30 minutes

### Takeaway
The candidates fall into six drive-time clusters. The south / Bay Area cluster (Pearland, Friendswood, Alvin, Manvel, League City, Clear Lake / Webster) is the tightest: every pair is 4 to 25 minutes apart except Manvel to League City and Clear Lake (30 to 32). The north and northwest clusters are 55 to 90 minutes from the owner's Alvin / Pearland / Manvel base and would need a separate contractor pool.

### Cited Findings
Drive times are free-flow estimates (no traffic) between city-center points, averaged over both directions, computed 2026-12-08 with the public OSRM routing service on OpenStreetMap data — [OSRM](https://project-osrm.org/), [routing endpoint](https://router.project-osrm.org/). Real Houston peak-hour times will be longer.

**Table 6A. Clusters and internal drive times (minutes).**

| Cluster | Members | Internal drive times | Links out of the cluster within 30 min |
|---|---|---|---|
| South / Bay Area | Pearland, Friendswood, Alvin, Manvel, Iowa Colony, League City, Clear Lake / Webster | Pearland to Friendswood 10; Alvin to Manvel 11; Friendswood to Clear Lake 13; Manvel to Iowa Colony 15; Friendswood to League City 15; Alvin to Friendswood 16; Pearland to Alvin 17; Pearland to Manvel 17; Pearland to Clear Lake 21; Alvin to Clear Lake 21; Alvin to League City 23; Pearland to League City 24; Manvel to Friendswood 25; League City to Clear Lake 4; Manvel to Clear Lake 30; Manvel to League City 32 | Pearland to Pasadena 22, Deer Park 25, downtown Houston 26, Bellaire 29; Manvel to Missouri City 22, Sienna 23, Sugar Land 28; Iowa Colony to Angleton 29 |
| West / Fort Bend | Sugar Land, Missouri City, Sienna, Richmond, Rosenberg, Katy, Cinco Ranch, Fulshear | Richmond to Rosenberg 6; Katy to Cinco Ranch 11; Sugar Land to Missouri City 12; Missouri City to Sienna 14; Sugar Land to Richmond 17; Katy to Fulshear 17; Cinco Ranch to Fulshear 17; Sugar Land to Sienna 20; Sugar Land to Rosenberg 20; Cinco Ranch to Richmond 22; Fulshear to Rosenberg 23; Fulshear to Richmond 26; Katy to Richmond 27; Sugar Land to Cinco Ranch 27; Sugar Land to Katy 33 | Sugar Land to Bellaire 22, Memorial 26, downtown 29; Katy to Memorial 28, Cypress 29; Missouri City to Manvel 22, Bellaire 23 |
| North | The Woodlands, Spring, Conroe, Tomball, Magnolia | Spring to The Woodlands 13; The Woodlands to Conroe 17; Tomball to Magnolia 19; Spring to Tomball 22; Spring to Conroe 25; The Woodlands to Tomball 27; The Woodlands to Magnolia 35 | Tomball to Cypress 24; Spring to Humble 22 |
| Northwest | Cypress | not applicable | Tomball 24; Katy 29; Memorial 30 |
| Northeast | Humble, Atascocita, Kingwood | Atascocita to Kingwood 9; Humble to Atascocita 10; Humble to Kingwood 17 | Humble to Spring 22, downtown 27 |
| East | Pasadena, Deer Park, Baytown | Pasadena to Deer Park 11; Deer Park to Baytown 18; Pasadena to Baytown 26 | Pasadena to downtown 20, Clear Lake 21, Pearland 22, Friendswood 23, League City 24 |
| Inner Houston | Downtown, Bellaire / West U, Memorial | Downtown to Bellaire 13; Bellaire to Memorial 15; Downtown to Memorial 16 | Pasadena 20, Sugar Land 22 to 29, Missouri City 23, Pearland 26 to 29, Humble 27, Katy 28 |
| Far south Brazoria | Lake Jackson, Angleton | Angleton to Lake Jackson 17 | Angleton to Iowa Colony 29 only |

**Table 6B. Drive time from the owner's base towns to every candidate (minutes).** Source: same OSRM calculation.

| To | From Alvin | From Pearland | From Manvel |
|---|---|---|---|
| Manvel | 11 | 17 | n/a |
| Friendswood | 16 | 10 | 25 |
| Pearland | 17 | n/a | 17 |
| Clear Lake / Webster | 21 | 21 | 30 |
| League City | 23 | 24 | 32 |
| Iowa Colony | 25 | 27 | 15 |
| Missouri City | 31 | 32 | 22 |
| Sienna | 32 | 33 | 23 |
| Angleton | 33 | 46 | 34 |
| Sugar Land | 37 | 35 | 28 |
| Pasadena | 37 | 22 | 39 |
| Downtown Houston | 40 | 26 | 31 |
| Bellaire / West U | 40 | 29 | 31 |
| Deer Park | 41 | 25 | 42 |
| Lake Jackson | 49 | 57 | 46 |
| Baytown | 51 | 40 | 57 |
| Richmond | 51 | 46 | 42 |
| Memorial | 53 | 40 | 44 |
| Rosenberg | 54 | 51 | 45 |
| Cinco Ranch | 61 | 51 | 52 |
| Humble | 62 | 49 | 53 |
| Fulshear | 65 | 56 | 56 |
| Katy | 67 | 56 | 58 |
| Cypress | 69 | 57 | 60 |
| Spring | 69 | 55 | 60 |
| Atascocita | 69 | 53 | 62 |
| Kingwood | 75 | 59 | 66 |
| The Woodlands | 76 | 61 | 67 |
| Tomball | 82 | 68 | 73 |
| Conroe | 88 | 73 | 79 |
| Magnolia | 93 | 79 | 84 |

**Table 6C. Cluster totals** (arithmetic on sections 1, 2 and 5; ZIP-based areas where available, so some city-limit figures are replaced by their ZIP equivalents).

| Cluster | Owner-occupied units | Core search volume / month | Registered POAs |
|---|---|---|---|
| South / Bay Area (Pearland ZIPs, Friendswood ZIP, League City ZIP, Clear Lake / Webster ZIPs, Alvin ZIP, Manvel / Iowa Colony / Rosharon ZIPs) | 132,959 | 850 | 310 |
| West / Fort Bend (Katy ZIPs, Sugar Land ZIPs, Missouri City ZIPs, Richmond / Rosenberg ZIPs, Fulshear ZIP) | 250,263 | 1,150 | 534 |
| North (Woodlands ZIPs, Spring ZIPs, Conroe ZIPs, Tomball ZIPs, Magnolia ZIPs) | 201,642 | 2,060 | 589 |
| Northwest (Cypress ZIPs) | 55,196 | 320 | 106 |
| Northeast (Humble / Atascocita ZIPs, Kingwood ZIPs) | 61,675 | 200 | 108 |

### Inferences
- A contractor based in Pearland or Friendswood reaches every south-cluster page in 25 minutes or less free-flow. A contractor based in Alvin reaches all of them in 25 or less too. A Manvel base is at the 30-minute edge for League City and Clear Lake.
- Missouri City and Sienna are the bridge between south and west: 22 to 23 minutes from Manvel, 12 to 20 from Sugar Land. A contractor based in Fresno, Missouri City or Manvel can cover both Manvel / Iowa Colony and Missouri City / Sienna.
- The west cluster is really two sub-clusters that only partly overlap: Sugar Land / Missouri City / Sienna / Richmond / Rosenberg, and Katy / Cinco Ranch / Fulshear. Richmond is the only point within 30 minutes of both Sugar Land (17) and Katy (27).
- Cypress has no cluster of its own. It needs either Tomball-based or Katy-based contractors, each 24 to 29 minutes away.
- Lake Jackson / Angleton is cut off: nothing but Iowa Colony is within 30 minutes of Angleton, and Lake Jackson is 46 to 57 minutes from the base towns.
- Houston proper is too large for one contractor set. South-cluster contractors can reach the south and southeast side (Pearland to downtown 26 minutes); the rest would need Houston-based contractors.

### Gaps
- Free-flow times understate real travel. No traffic-adjusted times were obtained (Google Maps was not readable). Corridors known for congestion were not quantified.
- City-center points do not represent the whole area; large areas such as Katy, Spring and Houston span 10 or more miles.
- The owner's exact base address and existing contractor contacts are not in the playbook, so the "home" columns use city centers.

---

## 7. Which 5 to 8 areas look strongest for a first wave, and which form a second wave

### Takeaway
**Researcher's assessment, not a finding:** the facts favor a first wave on the south / Bay Area cluster (Pearland, Friendswood, League City, Clear Lake / Webster, Manvel with Iowa Colony, Alvin) plus Missouri City / Sienna as a seventh page, with the west / Fort Bend belt (Sugar Land, Katy, Richmond / Rosenberg, Fulshear) as the second wave. The south wins on drive-time tightness, organic openness and the owner's recruiting reach, not on raw search demand, which is higher in the north and in Katy.

### Cited Findings
Each row repeats figures already sourced in sections 1 to 6: owner-occupied units, income and home value from ACS 2020-2024 via [Census Reporter](https://api.censusreporter.org/1.0/data/show/latest?table_ids=B01003,B25003,B19013,B25077,B25034&geo_ids=16000US4856348); growth from [Census Vintage 2025](https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_48.csv); search volume and keyword difficulty from [Semrush](https://www.semrush.com/analytics/keywordoverview/?db=us); POA counts from the [TREC HOA dataset](https://data.texas.gov/dataset/TREC-HOA-Management-Certificates/8auc-hzdi); Thumbtack counts from the pages in Table 3A; drive times from [OSRM](https://project-osrm.org/).

**Table 7A. Scorecard for all candidates.**

| Area | Owner-occupied units | Median HH income | Median home value | Core search / month | KD (bare / tx) | Registered POAs | Thumbtack five-star pros | Minutes from Pearland | Growth 2020 to 2025 or built 2020+ |
|---|---|---|---|---|---|---|---|---|---|
| Pearland | 33,855 city; 36,868 ZIPs | $118,842 | $356,300 | 340 | 5 / 2 | 94 | 80 | 0 | +1.8% |
| Friendswood | 11,543 | $126,508 | $420,100 | 120 | 8 / 11 | 56 | 28 | 10 | +0.6% |
| League City | 32,090 | $121,099 | $360,000 | 250 | 15 / 12 | 61 | 48 | 24 | +4.9% |
| Clear Lake / Webster | 19,590 ZIPs | $60,977 to $161,944 | $240,700 to $416,700 | 90 | 4 / 0 | 46 | not found | 21 | 2.2% built 2020+ |
| Manvel / Iowa Colony / Rosharon | 21,671 ZIPs | $119,287 to $134,016 | $338,100 to $377,900 | 20 | 0 | 36 | not found | 17 | Manvel +110.5%; Iowa Colony +152.8% |
| Alvin | 6,368 city; 12,740 ZIP | $71,477 | $228,700 | 30 | 0 | 17 | not found (page unusable) | 17 | +11.7% |
| Missouri City / Sienna | 22,367 city; 34,621 ZIPs | $94,390 city; $129,151 in 77459 | $311,400 city; $386,900 in 77459 | 140 | 3 / 7 | 57 | 203 | 32 (22 from Manvel) | +4.2% |
| Sugar Land | 30,887 city; 43,888 ZIPs | $136,217 | $430,200 | 360 | 38 / 12 | 112 | 103 | 35 | -3.0% |
| Katy area | 93,149 ZIPs | $87,808 to $148,720 | $255,900 to $476,200 | 580 | 34 / 15 | 232 | not found | 56 | Katy city +29.7%; 8.3% built 2020+ |
| Richmond / Rosenberg | 67,170 ZIPs | $73,186 to $141,869 | $237,700 to $406,300 | 50 | 8 / 0 | 120 | 8 (Rosenberg) | 46 to 51 | +15.0% / +11.6% |
| Fulshear | 8,984 city; 11,435 ZIP | $187,035 | $572,700 | 20 | 0 | 13 | not found | 56 | +297.3% |
| Cypress | 55,196 ZIPs | $119,191 to $143,934 | $369,000 to $409,400 | 320 | 8 / 3 | 106 | not found | 57 | 5.6% built 2020+ |
| The Woodlands | 31,948 CDP | $140,701 | $511,700 | 660 | 24 / 16 | 79 | not found | 61 | 2.5% built 2020+ |
| Spring area | 80,226 ZIPs | $88,617 to $140,683 | $231,400 to $417,500 | 530 | 8 / 22 | 190 | not found | 55 | 4.5% built 2020+ |
| Conroe | 21,737 city | $76,206 | $309,600 | 460 | 5 / 22 | 151 | 55 | 73 | +33.0% |
| Tomball area | 28,566 ZIPs | $102,488 to $129,327 | $332,300 to $378,200 | 240 | 8 / 3 | 97 | not found | 68 | Tomball city +28.1% |
| Humble / Atascocita | 43,507 ZIPs | $64,755 to $122,241 | $233,300 to $317,800 | 70 | no data / 22 | 69 | not found | 49 to 53 | Atascocita 9.7% built 2020+ |
| Kingwood | 18,168 ZIPs | $84,102 to $150,742 | $297,500 to $393,600 | 130 | 52 / 35 | 39 | not found | 59 | 1.6% built 2020+ |
| Houston proper | 391,519 | $64,813 | $277,800 | 1,730 | 42 / 42 | 1,810 (by city name) | 242 | 26 to downtown | +4.2% |
| Bellaire / West U | 12,560 ZIPs | $229,267 to $243,750 | $1,036,800 to $1,395,100 | 40 | 0 | 35 | 21 (Bellaire) | 29 | +1.3% / +0.7% |
| Memorial | 17,830 ZIPs | $101,995 to $136,149 | $679,900 to $1,127,500 | no data | no data | 118 | not found | 40 | 1.7% built 2020+ |
| Pasadena | 26,999 | $64,927 | $209,600 | 40 | 12 / 13 | 29 | 23 | 22 | -2.2% |
| Baytown | 16,191 | $59,910 | $197,300 | 90 | 9 / 0 | 90 | 36 | 40 | +1.2% |
| Lake Jackson / Angleton | 11,913 (two cities) | $90,938 / $86,712 | $250,100 / $212,900 | 0 / no data | no data | 14 | 7 / 6 | 57 / 46 | -1.3% / +9.7% |

- The site publishes a city page only where at least one contractor is enrolled, the target is 3 per area, and contractors should be within roughly 30 minutes of launch ZIPs; first contact with contractors is a phone call or in person — playbook file `/Users/georg/.claude/uploads/f40a20a1-74cb-40bd-90db-319ecc8878d5/32416148-Pressure Washington - brand playbook and keyword research.md`, "Business model", Chapters 4.2, 4.3 and 7.2 ([Notion source](https://app.notion.com/p/4024283627ef816db1f6e89f71bb555b))

### Inferences

**Assessment: recommended first wave (7 pages, one contractor pool plus one bridge).**

1. **Pearland.** Anchor of the cluster. 33,855 owner-occupied homes, $118,842 median income, the cluster's highest search volume (340), keyword difficulty of 5 / 2, 94 registered POAs, 80 five-star Thumbtack pros, and 10 to 24 minutes from every other south page.
2. **League City.** 32,090 owner-occupied homes, $121,099 income, 250 searches, KD 15 / 12, 61 POAs, 48 five-star pros.
3. **Friendswood.** Smaller (11,543 owner-occupied) but the richest of the south suburbs ($126,508 income, $420,100 home value), highest POA density in the cluster, and 10 minutes from Pearland, so it costs nothing extra to serve.
4. **Clear Lake / Webster.** 19,590 owner-occupied homes in the four ZIPs, 4 minutes from League City. Lead the page with "Clear Lake" (50 + 20 searches); "Webster" alone has almost no volume and is 22% owner-occupied.
5. **Manvel (with Iowa Colony / Rosharon).** 21,671 owner-occupied homes across the two ZIPs at 87% ownership and $119,000 to $134,000 income, the fastest growth in the cluster, and Meridiana on the national top-50 list. Search volume is only 20, so this is a bet on proximity to the owner's network and future demand, not on current search.
6. **Alvin.** The weakest on income ($71,477), search (30) and HOA count (17), but it is the owner's base, 11 to 17 minutes from Manvel and Pearland, and has zero keyword difficulty. It earns its place as a low-cost page where a first contractor is easiest to enroll, not as a demand driver.
7. **Missouri City / Sienna.** 34,621 owner-occupied homes, 85% ownership and $129,151 income in the Sienna ZIP, KD 3 / 7, the second-deepest Thumbtack supply in the metro (203), and 22 to 23 minutes from Manvel. It also opens the door to Sugar Land for wave two.

Why this set: combined it covers roughly 168,000 owner-occupied homes and about 990 core searches a month, every page except Missouri City sits within 25 minutes of a Pearland / Friendswood / Alvin contractor, keyword difficulty is 15 or lower on every page, and it matches where the owner can recruit by phone and in person.

**Assessment: second wave (west / Fort Bend, needs a second contractor pool).**

- **Sugar Land** (43,888 owner-occupied in its ZIPs, $136,217 income, 360 searches; KD 38 on the bare term so harder to rank), 12 minutes from Missouri City.
- **Katy, including Cinco Ranch** (93,149 owner-occupied in four ZIPs, 580 searches, 232 POAs, four of the nation's top-50 master-planned communities). The biggest single suburban prize, but 56 minutes from Pearland and KD 34.
- **Richmond / Rosenberg** (67,170 owner-occupied in the ZIPs; low search volume, but Richmond is the only point within 30 minutes of both Sugar Land and Katy).
- **Fulshear** (highest income of any candidate at $187,035, 90% ownership, fastest growth; almost no search volume yet; 17 minutes from Katy).

**Assessment: third wave (north and northwest, a third pool).** The Woodlands, Spring, Conroe, Tomball and Cypress. This group has the highest search demand in the metro (about 2,380 a month including Cypress) and high incomes, but it is 55 to 90 minutes from the owner's base, has the most visible entrenched operators on Angi (Kelly's Pressuring with 187 reviews, Reads with 131 to 147) and moderate keyword difficulty (16 to 24 on the "tx" terms).

**Assessment: hold or treat differently.**

- **Houston proper.** Too big and too mixed for one page and one contractor set (42% ownership, KD 42). A "Houston" page is worth having for the brand term (720 searches), and south-cluster contractors can serve the south and southeast side, but it should not be counted on for early rankings.
- **Bellaire / West U and Memorial.** Highest home values, small counts, no measurable city-name search. Better handled later as Houston neighborhood pages served by inner-Houston contractors.
- **Humble / Atascocita / Kingwood.** Atascocita is attractive on paper (26,895 owner-occupied, $118,226 income) but search volume is near zero and Kingwood has the highest keyword difficulty measured (52). Third wave or later.
- **Pasadena, Deer Park, Baytown.** Close to the south cluster (Pasadena 22 minutes from Pearland) and useful as a contractor source, but lower income, low HOA density and little search. Add Pasadena / Deer Park only if an enrolled contractor is based there.
- **Lake Jackson / Angleton.** No search data, thinnest contractor supply (6 to 7 Thumbtack pros), 46 to 57 minutes from Pearland. Not recommended for the first two waves.

**The case against this ordering (for the owner to weigh).**

- If the only goal were search demand per page, the first wave would be The Woodlands, Katy, Spring, Conroe, Sugar Land, Pearland, Cypress and League City. The recommended first wave captures roughly 990 of about 6,400 measurable core searches a month across all candidates, about 15%.
- The south's low keyword difficulty comes paired with high paid-competition scores (Friendswood 0.98, League City up to 0.98, Pearland 0.74). Paid search there may be more contested than organic.
- Manvel and Alvin are included for proximity and recruiting ease. On demand facts alone they would not make a top 8.
- The map pack was not observed for any city. If a manual check shows the south packs are locked up by companies with hundreds of Google reviews, the "open market" reading weakens.

### Gaps
- No weighting model was agreed with the owner; the ranking above is a judgment across the table, not a computed score. A different weighting (for example search volume first) reorders it.
- Whether any contractor is already willing to enroll in any area is unknown. Since pages go live only with an enrolled contractor, the real first wave is whichever of these areas reaches one signed, insured contractor first.
- Launch ZIP codes were not chosen here. Candidate ZIPs per first-wave page, from the ZIPs used in section 1: Pearland 77581, 77584; Friendswood 77546; League City 77573; Clear Lake / Webster 77058, 77059, 77062, 77598; Manvel / Iowa Colony 77578, 77583; Alvin 77511; Missouri City / Sienna 77459, 77489.
- Job economics by area (average ticket, travel cost, contractor price) were not researched; the rate card (playbook Chapter 3) is not yet written.
- Map pack composition, Facebook / Nextdoor operator density and traffic-adjusted drive times remain unverified (see gaps in sections 3, 4 and 6).
