# Quote form spec — "Get your price" (revised)

*Draft, 12/11. For Christian. It replaces Chapter 7.3. George has approved adding text-message consent and changing the card wording; this spec writes those in and aligns the fields with the Chapter 3 draft (`drafts/chapter-3-service-menu-and-rate-card.md`).*

**What changed from Chapter 7.3**

1. **Text-message consent** is added. Without it, carriers will not approve any of the texts the site and dashboard send.
2. **Size questions** now use the Chapter 3 tiers, as tap buttons in place of dropdowns.
3. **Three questions are new:** storeys, surface type and whether there is a working outdoor tap.
4. **The form is split into four short steps.**
5. **Photos are prompted, not just offered,** for the services that can't be priced without them.

---

## 1. Steps and fields

Use large tap buttons for every multiple-choice question. The strongest evidence on form design (a HubSpot analysis of 40,000 landing pages) found that extra single-line fields cost little, while dropdowns and large text boxes cost more. The evidence that multi-step forms convert better is weaker: mostly agency and vendor case studies.

### Step 1 — What can we clean?

| Field | Type | Required | Options |
| --- | --- | --- | --- |
| Services | Multi-select tiles | Yes, at least one | House washing · Roof cleaning · Driveway · Walkway or sidewalk · Patio or pool deck · Deck · Fence · Gutters · Commercial property · Something else |

"Commercial property" switches the rest of the form to the bid variant in section 6.

### Step 2 — About your home

Show only the questions that match the services picked.

| Field | Shown when | Type | Options |
| --- | --- | --- | --- |
| Storeys | House, roof or gutters | Buttons | 1 · 2 · 3 or more |
| Living area | House or roof | Buttons | Under 1,500 · 1,500–2,500 · 2,500–4,000 · Over 4,000 sq ft · Not sure |
| Siding | House | Buttons | Vinyl · Brick · Stucco · Hardie or fiber cement · Wood · Not sure |
| Roof type | Roof | Buttons | Shingle · Tile · Metal · Not sure |
| Driveway size | Driveway | Buttons | 1-car · 2-car · 3-car · Extended or circular |
| Patio, pool deck or deck size | Patio, pool deck or deck | Buttons | Small (up to 200 sq ft) · Medium (200–400) · Large (400–800) · Larger |
| Fence length | Fence | Buttons | Up to 100 ft · 100–200 ft · Over 200 ft · Not sure |
| Problem areas | Always | Multi-select, optional | Green or black algae · Rust stains · Oil stains · None of these |
| Working outdoor tap | Always | Buttons | Yes · No · Not sure |

Store each answer as the tier key from Chapter 3, not as display text, so the form, the rate card and the contractor price list read the same values.

### Step 3 — Photos

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| Photos | Upload, up to 3 | No | Accept phone camera formats, including HEIC. |

Show the prompt "Photos let us fix your price today" when the answers include any of: roof, deck, fence, 3 or more storeys, over 4,000 sq ft, extended or circular driveway, "Larger" patio, rust or oil stains. For everything else, show photos as optional with no prompt.

### Step 4 — Where to send your price

| Field | Type | Required |
| --- | --- | --- |
| Name | Text | Yes |
| Phone | Phone | Yes |
| Text consent (section 2) | Two checkboxes, unticked | No |
| Email | Email | Yes |
| Service address | Address autocomplete | Yes |
| Preferred timing | Buttons: ASAP · This week · Next week · Flexible | Yes |
| Notes | One-line text, optional, last | No |

**Submit button:** Send me a price

---

## 2. Text-message consent

Carrier reviewers check the live form before approving the brand's texting. They expect an optional, unticked checkbox with the brand name, message types, frequency, rates, STOP and HELP, and links to the terms and privacy policy. They also expect marketing consent to be separate from service messages. The wording below is a draft that follows that checklist; it is not carrier-supplied text.

**Checkbox 1, directly under the phone field (service messages):**

> I agree to receive text messages from Pressure Washington about my quote, booking and appointment (confirmation, reminders, on-the-way and completion messages). Message frequency varies, up to about 8 messages per job. Message and data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase. See our SMS Terms and Privacy Policy.

**Checkbox 2 (review request):**

> I also agree to receive one text from Pressure Washington after my service asking for a review. Message and data rates may apply. Reply STOP to opt out.

**Rules**

- Both boxes are unticked by default and neither is required. The form must submit with both unticked.
- "SMS Terms" and "Privacy Policy" link to `/sms-terms` and `/privacy` on the same domain.
- **If checkbox 1 is unticked:** no texts at all. The auto-reply goes by email only and George calls.
- **If checkbox 2 is unticked:** the review request goes by email only.
- **Record with every submission:** the state of each checkbox, the exact wording shown, a timestamp and the IP address. Keep these for at least five years.

**Phone bookings.** Many customers will call and never see the form. George asks on the quote call, and the dashboard records the yes with date, time and number:

> "Can we text you your confirmation, a reminder, and a heads-up when the crew is on the way? Message and data rates may apply and you can reply STOP anytime."

**Pages that must exist before registration is submitted**

| Page | Must contain |
| --- | --- |
| `/privacy` | A statement that mobile numbers and text opt-in data are not sold or shared with third parties for marketing. |
| `/sms-terms` | Programme name, message types, frequency, "Message and data rates may apply", STOP and HELP, support phone and email, a carrier-liability disclaimer, and a link to the privacy policy. |
| The rest of the site | Live, with real content. Reviewers reject sites that are only a form. |

Registration can't finish until the site is live. The research estimates one to three weeks including a possible rejection, so start it the day the site goes up.

---

## 3. After submit

| Event | What happens |
| --- | --- |
| Confirmation screen | "Got it — we'll call you today with a price." plus the phone number as a tap-to-call link. |
| Auto-reply email | Always sent. Same line, plus a summary of what they asked for. |
| Auto-reply text | Only if checkbox 1 is ticked. See wording below. |
| Notify George | Text and email immediately, with every answer and the photos. |
| Lead record | Created in the dashboard admin view, with consent state attached. |

**First text to a customer.** The first message has to carry the brand name, frequency, rates, and STOP and HELP:

> Pressure Washington: Got it — we'll call you today with a price. Msg frequency varies. Msg & data rates may apply. Reply STOP to opt out, HELP for help.

Later texts start with "Pressure Washington:" and keep the playbook wording.

---

## 4. Card wording

The form takes no card details. These two changes belong to the quote call and the confirmation message, and are listed here because George approved them with the form changes.

- **How the card is taken.** George texts a hosted payment link during the call and the customer enters the card on the processor's page. Reading a card number aloud on a recorded line conflicts with card-security rules, and it puts the business in scope for handling card data.
- **What the customer is told.** A card hold lasts about 7 days, and about 5 for Visa when the business keys the card. For jobs booked further out than that, the card is saved and charged when the crew is confirmed. Replace "authorized today" in Chapter 2 with wording that is true in both cases:

> Your card is saved today and charged once your crew is confirmed, a day or two before we come out. Full refund if we can't make your day.

---

## 5. Build notes for Vercel

- **Photo uploads:** send files from the browser straight to object storage with a signed upload, not through a serverless function. Vercel functions cap request size (about 4.5 MB when last checked; confirm), and phone photos exceed it.
- **Spam:** a honeypot field plus an invisible challenge. No visible puzzle.
- **Partial submissions:** save step 4 contact details only on submit, not on step change, so nobody is contacted without sending the form.
- **Analytics events:** form start, each step completed, form submit, tap-to-call, email click.
- **Speed:** meet the Core Web Vitals thresholds on mobile (largest paint within 2.5 seconds, interaction response within 200 ms, layout shift under 0.1). These replace the playbook's "under 3 seconds".
- **Accessibility:** buttons and checkboxes reachable by keyboard and labelled for screen readers. Courts use WCAG 2.1 AA as the benchmark.

---

## 6. Commercial variant ("Request a bid")

Shown when "Commercial property" is picked in step 1, and on the Commercial page.

| Field | Type | Required |
| --- | --- | --- |
| Property type | Buttons: Storefront or retail · Apartment community or HOA · Office · Restaurant · Parking lot or garage · Other | Yes |
| What needs cleaning | Multi-select: Sidewalks and entries · Building exterior · Parking areas · Dumpster pad · Breezeways and stairwells · Other | Yes |
| One-time or recurring | Buttons: One-time · Monthly · Quarterly · Not sure | Yes |
| Photos | Upload, up to 3 | No |
| Name, company, phone, email, property address | Text | Yes |
| Text consent | Same two checkboxes | No |
| Notes | Text | No |

**Submit button:** Request a bid

---

## Open items

1. **Review-request texts.** (George) Checkbox 2 can be dropped if review requests go by email only. That is the simpler option for carrier approval.
2. **Missed-call text-back.** (George, attorney) The conversion research says it belongs at launch; the compliance research says there is no consent on file for a caller who never submitted the form. It stays out of this spec until that is settled.
3. **Consent wording.** (Attorney) The checkbox and phone-script wording are drafts.
4. **Address autocomplete provider and storage choice.** (Christian)
