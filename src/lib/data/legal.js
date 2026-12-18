// Legal copy lives in data, not in JSX. Pages are just a template that renders it,
// so a future admin panel (or a lawyer) can edit the wording without touching components.
//
// IMPORTANT: this is a general template, not legal advice. Numbers marked PLACEHOLDER
// (deposit, deadlines, retention periods) must match your real business rules.

const updated = "18 December 2026";

export const legal = {
  privacy: {
    title: "Privacy Policy",
    intro: "How Kopje Safaris collects, uses and protects your personal information.",
    updated,
    sections: [
      {
        id: "who-we-are",
        title: "Who we are",
        paragraphs: [
          "Kopje Safaris (\"we\", \"us\") is a safari operator based in Nairobi, Kenya. We are responsible for the personal information described in this policy.",
        ],
      },
      {
        id: "information-we-collect",
        title: "Information we collect",
        paragraphs: ["We collect only what we need to answer your enquiry and run your trip."],
        list: [
          "Enquiry details: your name, email address, phone number, number of travellers, preferred month, destination interests, budget range and message.",
          "Booking details, only if you book: dates of birth, passport details, dietary and accessibility needs, medical information relevant to your safety, and an emergency contact.",
          "Payment details are handled by our payment provider. We do not store full card numbers.",
          "Technical data: basic server logs such as IP address and browser type, kept for security and fault-finding.",
        ],
      },
      {
        id: "how-we-use-it",
        title: "How we use your information",
        list: [
          "To reply to your enquiry and prepare a route and price.",
          "To book and run your trip, including camps, flights, guides and permits.",
          "To keep you safe, for example by briefing your guide about a medical need.",
          "To meet legal, tax and accounting obligations.",
          "To send you information about your booking. We send marketing email only if you ask for it, and every message lets you unsubscribe.",
        ],
      },
      {
        id: "legal-basis",
        title: "Our legal basis",
        paragraphs: [
          "Where data protection law requires a legal basis, including the Kenya Data Protection Act, 2019 and, for guests in the EU and UK, the GDPR, we rely on the following:",
        ],
        list: [
          "Contract: to answer your request and deliver the trip you book.",
          "Consent: for health information and for marketing email. You can withdraw consent at any time.",
          "Legitimate interests: to keep our website secure and to improve our service.",
          "Legal obligation: to keep financial records and comply with authorities.",
        ],
      },
      {
        id: "who-we-share-with",
        title: "Who we share it with",
        paragraphs: [
          "We share information only where it is needed to deliver your trip: camps and lodges, guides, airlines and charter operators, park authorities, and service providers such as our payment, email and hosting providers. They may use it only for those purposes. We do not sell your personal information.",
        ],
      },
      {
        id: "international-transfers",
        title: "International transfers",
        paragraphs: [
          "Your trip involves suppliers in several countries, and some of our service providers are based outside Kenya. Where we transfer data, we take steps to make sure it stays protected, such as contractual safeguards.",
        ],
      },
      {
        id: "how-long-we-keep-it",
        title: "How long we keep it",
        list: [
          "Enquiries that do not become a booking: up to 24 months (PLACEHOLDER).",
          "Booking and financial records: 7 years, as required for accounting (PLACEHOLDER).",
          "Medical and passport details: deleted within 12 months after your trip ends (PLACEHOLDER).",
        ],
      },
      {
        id: "your-rights",
        title: "Your rights",
        paragraphs: [
          "You can ask us to give you a copy of your information, correct it, delete it, restrict or object to how we use it, or move it to another provider. You can also withdraw consent at any time. Email us and we will reply within 30 days.",
          "If you are unhappy with how we handle your information, you can complain to the Office of the Data Protection Commissioner in Kenya or to the data protection authority in your own country.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies",
        paragraphs: [
          "This website uses only what it needs to work. We do not currently use advertising or analytics cookies. If that changes, we will update this page and ask for your consent where the law requires it.",
        ],
      },
      {
        id: "security",
        title: "Security",
        paragraphs: [
          "We use encrypted connections, restrict access to personal information to staff who need it, and review our suppliers. No system is perfectly secure, and we will tell you promptly if a breach affects you.",
        ],
      },
      {
        id: "children",
        title: "Children",
        paragraphs: [
          "Our website is meant for adults. We collect information about children only when a parent or guardian includes them in a booking.",
        ],
      },
      {
        id: "changes",
        title: "Changes to this policy",
        paragraphs: [
          "We will post any changes here and update the date at the top. If a change is significant, we will tell you directly.",
        ],
      },
    ],
  },

  terms: {
    title: "Terms & Conditions",
    intro: "The terms that apply when you enquire about or book a safari with Kopje Safaris.",
    updated,
    sections: [
      {
        id: "about-these-terms",
        title: "About these terms",
        paragraphs: [
          "These terms form your contract with Kopje Safaris (\"we\", \"us\") once your booking is confirmed. Please read them before you pay a deposit. If anything is unclear, ask us first.",
        ],
      },
      {
        id: "enquiries-and-bookings",
        title: "Enquiries and bookings",
        paragraphs: [
          "A quote is not a booking. Your booking is confirmed when we send you written confirmation and have received your deposit. The person who makes the booking is responsible for the information given about everyone in the group.",
        ],
      },
      {
        id: "prices-and-payment",
        title: "Prices and payment",
        list: [
          "Prices are quoted in US dollars, per person, and include what is listed on the itinerary page.",
          "A deposit of 30% is due to confirm your booking (PLACEHOLDER).",
          "The balance is due 90 days before departure (PLACEHOLDER). Bookings made later are paid in full at confirmation.",
          "Prices can change before confirmation. After confirmation we will not increase your price except for government taxes or park fees that change outside our control.",
        ],
      },
      {
        id: "cancelling",
        title: "If you cancel",
        paragraphs: [
          "You must tell us in writing. Cancellation charges are a percentage of the total trip price, based on how long before departure we receive your notice (all figures are PLACEHOLDERS):",
        ],
        list: [
          "More than 90 days: the deposit is kept.",
          "89 to 60 days: 50%.",
          "59 to 30 days: 75%.",
          "29 days or fewer, or no-show: 100%.",
          "Some items, such as gorilla permits and scheduled flights, are non-refundable once purchased. We will tell you which before you pay.",
        ],
      },
      {
        id: "changes",
        title: "Changes to your booking",
        paragraphs: [
          "If you want to change dates or camps, tell us and we will try to help. Supplier charges and price differences may apply. If we have to change your trip, for example because a camp closes or a flight is rescheduled, we will offer an alternative of similar standard. If you do not want it, we will refund what you have paid for the part we cannot provide.",
        ],
      },
      {
        id: "documents-and-insurance",
        title: "Travel documents and insurance",
        paragraphs: [
          "You are responsible for a valid passport, visas, vaccination certificates and any other documents each country requires. We strongly require comprehensive travel insurance that covers medical treatment, emergency evacuation, cancellation and baggage. We cannot take you on safari without proof of cover for medical and evacuation costs.",
        ],
      },
      {
        id: "health-safety-wildlife",
        title: "Health, safety and wildlife",
        paragraphs: [
          "Safari takes place in remote areas with wild animals. Our guides are trained and our vehicles are maintained, but the risks cannot be removed. You agree to follow your guide's instructions at all times, including staying in the vehicle where told and keeping to the safe distance they set. Tell us before booking about any medical condition, mobility need or pregnancy that could affect your trip.",
        ],
      },
      {
        id: "conduct-conservation",
        title: "Conduct and conservation",
        paragraphs: [
          "We may remove a guest from an activity, without refund, if their behaviour endangers people or wildlife. Please do not feed or disturb animals, drone-fly without permission, or leave litter.",
        ],
      },
      {
        id: "our-responsibility",
        title: "Our responsibility",
        paragraphs: [
          "We take reasonable care to arrange your trip and to choose competent suppliers. Camps, airlines and other suppliers run their own services, and we are not responsible for their failures except where we did not take reasonable care in choosing them. Our liability is limited to the price you paid for the affected part of your trip, except where the law does not allow us to limit it. Nothing in these terms limits liability for death or personal injury caused by our negligence, or for fraud.",
        ],
      },
      {
        id: "force-majeure",
        title: "Events outside our control",
        paragraphs: [
          "We are not liable for failing to deliver your trip because of events we could not reasonably prevent, such as severe weather, natural disaster, war, civil unrest, epidemics, border closures or government action. We will work with you on alternatives and refund amounts we recover from suppliers.",
        ],
      },
      {
        id: "complaints",
        title: "Complaints",
        paragraphs: [
          "If something goes wrong during your trip, tell your guide or our office straight away so we can fix it. If it is not resolved, write to us within 28 days of returning home and we will respond in writing.",
        ],
      },
      {
        id: "website-use",
        title: "Using this website",
        paragraphs: [
          "Text, photographs and design on this website belong to us or our licensors. You may view and share pages for personal use but not copy them for commercial use. We aim to keep information accurate, but itineraries, availability and prices can change, and only your written confirmation is binding.",
        ],
      },
      {
        id: "governing-law",
        title: "Governing law",
        paragraphs: [
          "These terms are governed by the laws of Kenya, and the Kenyan courts have jurisdiction. If you live elsewhere, this does not remove consumer rights that the law of your country gives you.",
        ],
      },
    ],
  },
};