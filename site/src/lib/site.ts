// Brand constants. Values marked PLACEHOLDER must be replaced before launch.

export const site = {
  name: "Pressure Washington",
  slogan: "The Wright Way to Wash",
  url: "https://pressurewashington.com",
  // PLACEHOLDER: 555-01xx numbers are reserved for fiction. Swap in the call-tracking number.
  phone: { display: "(832) 555-0142", tel: "+18325550142" },
  // PLACEHOLDER: confirm the mailbox exists.
  email: "hello@pressurewashington.com",
  // PLACEHOLDER: hours have not been decided. Used by the contact page's "open now" status.
  hours: {
    timeZone: "America/Chicago",
    openHour: 7,
    closeHour: 19,
    openDays: [1, 2, 3, 4, 5, 6], // Monday to Saturday
    label: "Monday to Saturday, 7 am to 7 pm Central",
  },
};

export const telHref = `tel:${site.phone.tel}`;
export const smsHref = `sms:${site.phone.tel}`;
export const mailHref = `mailto:${site.email}`;

// The three proof points, always in this order (playbook Ch. 1, 5.5, 6.6).
export const proofPoints = [
  {
    key: "price",
    icon: "tag",
    title: "Fixed price upfront",
    body: "The price we quote is the price you pay. It won't change when the crew gets there.",
  },
  {
    key: "insured",
    icon: "shield",
    title: "Insured crews",
    body: "Every crew carries general liability coverage, on every job.",
  },
  {
    key: "guarantee",
    icon: "redo",
    title: "7-day redo guarantee",
    body: "If anything isn't right, tell us within 7 days and we'll redo it free.",
  },
] as const;

// Card wording approved 12/11 (quote-form spec, section 4).
export const cardWording =
  "Your card is saved today and charged once your crew is confirmed, a day or two before we come out. Full refund if we can't make your day.";
