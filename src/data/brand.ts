export const BRAND = {
  name: "MARZANA",
  tagline: "Boutique Hospitality in Galle Fort",
  city: "Galle Fort",
  country: "Sri Lanka",
  address: "28 Pedlar Street, Historic Fort, Galle 80000, Sri Lanka",
  email: "hello@marzanagalle.lk",
  reservationsEmail: "reservations@marzanagalle.lk",
  phone: "+94 91 224 6810",
  phoneHref: "tel:+94912246810",
  whatsappNumber: "94912246810",
  mapsUrl: "https://maps.google.com/?q=Pedlar+Street+Galle+Fort+Sri+Lanka",
  hours: "Daily, 24/7 Front Desk & Concierge",
  checkIn: "3:00 PM",
  checkOut: "11:00 AM",
  bio: "A thoughtful boutique hospitality experience inside historic Galle Fort. Discover comfort, coastal heritage, and meaningful moments in a courtyard sanctuary designed around your values.",
} as const;

export function buildMarzanaWhatsApp(message: string) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LEFT = [
  { label: "HOME", href: "/" },
  { label: "STAY", href: "/stay" },
  { label: "EXPERIENCE", href: "/experience" },
  { label: "DINING", href: "/dining" },
] as const;

export const NAV_RIGHT = [
  { label: "WELLNESS", href: "/wellness" },
  { label: "EXPLORE", href: "/explore" },
  { label: "ABOUT", href: "/about" },
] as const;

export const NAV_ALL = [
  ...NAV_LEFT,
  ...NAV_RIGHT,
  { label: "CONTACT", href: "/contact" },
] as const;

export const HERO_ANCHORS = [
  { num: "01.", label: "INTRODUCTION", href: "#introduction" },
  { num: "02.", label: "THE STAY", href: "#the-stay" },
  { num: "03.", label: "EXPERIENCE", href: "#experience" },
  { num: "04.", label: "DINING", href: "#dining" },
  { num: "05.", label: "WELLNESS", href: "#wellness" },
  { num: "06.", label: "GALLE FORT", href: "#galle-fort" },
] as const;

export const HERO_STRIP_PHOTOS = [
  { src: "/images/intro-courtyard.jpg", alt: "Whitewashed coral-stone courtyard arcade at MARZANA" },
  { src: "/images/room-classic.jpg", alt: "Carved teak bedroom suite at MARZANA Galle Fort" },
  { src: "/images/dining-main.jpg", alt: "Candlelit halal coastal dining table under stone arches" },
  { src: "/images/wellness-prayer.jpg", alt: "Quiet limestone reflection and prayer sanctuary" },
  { src: "/images/explore-ramparts.jpg", alt: "Galle Fort stone ramparts overlooking the Indian Ocean" },
  { src: "/images/cta-doorway.jpg", alt: "Carved teak heritage archway at twilight" },
] as const;

export const INTRO_PILLARS = [
  {
    num: "01",
    title: "TIMELESS COASTAL HERITAGE",
    text: "Restored coral-stone colonnades, brass lanterns, and shaded courtyards inspired by centuries of Galle Fort living.",
  },
  {
    num: "02",
    title: "THOUGHTFUL VALUES-LED HOSTING",
    text: "Halal-certified kitchens, peaceful prayer amenities, and discreet privacy woven effortlessly into everyday comfort.",
  },
  {
    num: "03",
    title: "STEPS FROM THE INDIAN OCEAN",
    text: "Tucked along quiet Pedlar Street, minutes on foot from the lighthouse, ramparts, and historic Meeran Mosque.",
  },
] as const;

export const PURPOSE_FEATURES = [
  {
    num: "01",
    title: "HALAL DINING",
    description:
      "Enjoy carefully prepared 100% halal dining inspired by coastal Sri Lankan heritage, Moorish spice trails, and fresh seasonal produce.",
  },
  {
    num: "02",
    title: "PRAYER FACILITIES",
    description:
      "A dedicated sanctuary prayer hall alongside in-room Qibla markers, woven mats, and private ablution amenities support your daily rhythm.",
  },
  {
    num: "03",
    title: "FAMILY COMFORT",
    description:
      "Generous interconnecting residences, calm shaded courtyards, and thoughtful multi-generational hosting make travelling together effortless.",
  },
  {
    num: "04",
    title: "PRIVATE HOSPITALITY",
    description:
      "Experience unhurried privacy with discreet suite service, private dining alcoves, and personal concierge attention day and night.",
  },
] as const;

export const DINING_HIGHLIGHTS = [
  {
    num: "01",
    title: "100% HALAL CERTIFIED KITCHEN",
    text: "Every spice blend, coastal catch, and slow-braised heritage dish is prepared with verified halal integrity.",
  },
  {
    num: "02",
    title: "COURTYARD MORNING BREAKFAST",
    text: "Warm string hoppers, Ceylon estate tea, spiced fruit, and freshly baked flatbread served beneath the palms.",
  },
  {
    num: "03",
    title: "PRIVATE ALCOVE & SUITE DINING",
    text: "Reserve a candlelit stone archway for intimate family gatherings or unwind with unhurried in-suite service.",
  },
  {
    num: "04",
    title: "ZERO-ALCOHOL BOTANICAL ELIXIRS",
    text: "Handcrafted king-coconut infusions, cardamom iced teas, and citrus-herb tonics curated for warm coastal evenings.",
  },
] as const;

export const WELLNESS_CARDS = [
  {
    num: "01",
    title: "A PLACE TO PRAY",
    description:
      "A serene whitewashed reflection and prayer hall with woven mats, warm natural light, and dedicated wudu facilities.",
    image: "/images/wellness-prayer.jpg",
  },
  {
    num: "02",
    title: "HERBAL BATHHOUSE",
    description:
      "Unwind in our private travertine steam room and coastal herbal soak ritual designed to refresh body and spirit.",
    image: "/images/wellness-bathhouse.jpg",
  },
  {
    num: "03",
    title: "QUIET MOMENTS",
    description:
      "Find stillness in shaded veranda courtyards, reading corners, and sunlit stone alcoves made for unhurried rest.",
    image: "/images/wellness-quiet.jpg",
  },
] as const;

export const STATS_KPIS = [
  { value: "3", label: "ROOM COLLECTIONS" },
  { value: "68 M²", label: "FAMILY SUITE SPACE" },
  { value: "5 MIN", label: "TO GALLE LIGHTHOUSE" },
  { value: "5", label: "DAILY PRAYERS SUPPORTED" },
] as const;

export const FAMILY_POINTS = [
  { num: "01", title: "TWO-BEDROOM FAMILY RESIDENCES" },
  { num: "02", title: "FLEXIBLE INTERCONNECTING SUITES" },
  { num: "03", title: "CHILD-FRIENDLY COURTYARD DINING" },
  { num: "04", title: "CURATED COASTAL FAMILY EXCURSIONS" },
] as const;

export const PRIVACY_POINTS = [
  { num: "01", title: "PRIVATE BATHHOUSE SESSIONS BY APPOINTMENT" },
  { num: "02", title: "DISCREET IN-SUITE CHECK-IN & DINING" },
  { num: "03", title: "SHADED COURTYARD PRIVACY SCREENS" },
  { num: "04", title: "TAILORED PRIVATE DRIVER & AIRPORT TRANSFERS" },
] as const;

export const EXPLORE_DESTINATIONS = [
  {
    num: "01",
    title: "THE FORT RAMPARTS",
    short: "Walk the 17th-century coral-stone bastions at golden hour as waves roll beneath Galle Lighthouse.",
    image: "/images/explore-ramparts.jpg",
  },
  {
    num: "02",
    title: "HERITAGE LANES",
    short: "Wander cobbled Pedlar and Church Streets framed by lime-washed verandas, museums, and historic Meeran Mosque.",
    image: "/images/explore-heritage.jpg",
  },
  {
    num: "03",
    title: "LOCAL CRAFT & CULTURE",
    short: "Meet Beeralu bobbin-lace artisans, gem cutters, brass founders, and spice merchants in quiet fort workshops.",
    image: "/images/explore-craft.jpg",
  },
  {
    num: "04",
    title: "COAST & BEYOND",
    short: "Venture to secluded southern bays, cinnamon island estates, and lush river mangroves just beyond the fort walls.",
    image: "/images/explore-coast.jpg",
  },
  {
    num: "05",
    title: "COASTAL SPICE CUISINE",
    short: "Discover centuries-old Southern Sri Lankan and Moorish culinary traditions rooted in Ceylon cinnamon and fresh sea air.",
    image: "/images/explore-cuisine.jpg",
  },
  {
    num: "06",
    title: "QUIET SUNSET BAYS",
    short: "Enjoy unhurried late afternoons along Thalpe and Unawatuna lagoons with private chauffeur transfers arranged by our desk.",
    image: "/images/stats-cobalt.jpg",
  },
] as const;

export const GALLERY_TILES = [
  { label: "ARCHITECTURE", image: "/images/intro-courtyard.jpg" },
  { label: "ROOMS & SUITES", image: "/images/room-deluxe.jpg" },
  { label: "DINING", image: "/images/dining-main.jpg" },
  { label: "WELLNESS", image: "/images/wellness-bathhouse.jpg" },
  { label: "COURTYARD", image: "/images/wellness-quiet.jpg" },
  { label: "GALLE FORT", image: "/images/explore-ramparts.jpg" },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "“A rare sanctuary where every detail felt genuinely considered. From the tranquil prayer space to the morning courtyard breakfast, MARZANA felt like our own home in Galle Fort.”",
    author: "SARAH M.",
    meta: "GUEST, LONDON",
  },
  {
    quote:
      "“We travelled as three generations and booked the Family Suite. Calm interiors, warm Sri Lankan hospitality, and effortless privacy — we never wanted to leave the courtyard.”",
    author: "OMAR R.",
    meta: "GUEST, DUBAI",
  },
  {
    quote:
      "“Walking back from the ramparts at dusk into glowing brass lanterns and cardamom tea was unforgettable. Quiet luxury done with real sincerity and heart.”",
    author: "AMINA K.",
    meta: "GUEST, DOHA",
  },
] as const;

export const EXPERIENCE_PILLARS = [
  {
    num: "01",
    title: "THOUGHTFUL WELCOME",
    description:
      "Arrive to chilled king-coconut water, warm spiced towels, and unhurried personal check-in inside our shaded limestone courtyard.",
    image: "/images/hero-about.jpg",
  },
  {
    num: "02",
    title: "FAMILY MOMENTS",
    description:
      "Generous suites, private courtyard tables, and tailored coastal itineraries designed so every generation travels at ease.",
    image: "/images/room-family.jpg",
  },
  {
    num: "03",
    title: "CULTURAL DISCOVERY",
    description:
      "Private walks through Galle Fort’s historic mosques, ramparts, and heritage craft ateliers hosted by local storytellers.",
    image: "/images/explore-heritage.jpg",
  },
  {
    num: "04",
    title: "PERSONAL CONCIERGE",
    description:
      "Available 24/7 for airport transfers from Colombo, private dining requests, bathhouse reservations, and bespoke day trips.",
    image: "/images/dining-private.jpg",
  },
] as const;

export const GUEST_SERVICES = [
  { num: "01", title: "24/7 PERSONAL CONCIERGE & WHATSAPP HOSTING" },
  { num: "02", title: "PRIVATE CHAUFFEUR TRANSFERS FROM BANDARANAIKE AIRPORT (CMB)" },
  { num: "03", title: "COMPLIMENTARY COURTYARD BREAKFAST & EVENING TEA" },
  { num: "04", title: "DEDICATED PRAYER HALL & IN-ROOM PRAYER AMENITIES" },
  { num: "05", title: "PRIVATE HERBAL BATHHOUSE RESERVATIONS" },
  { num: "06", title: "CURATED GALLE FORT HERITAGE & COASTAL EXCURSIONS" },
] as const;

export const ABOUT_VALUES = [
  {
    num: "01",
    title: "RESPECT",
    description:
      "Honouring our guests’ cultural rhythms, personal privacy, and peaceful routines in every interaction.",
  },
  {
    num: "02",
    title: "THOUGHTFULNESS",
    description:
      "Anticipating the quiet details — from prayer mats and Qibla direction to children’s comforts — before you ever need to ask.",
  },
  {
    num: "03",
    title: "AUTHENTICITY",
    description:
      "Celebrating Galle Fort’s living coral-stone architecture, local artisans, and coastal Sri Lankan hospitality.",
  },
  {
    num: "04",
    title: "COMFORT",
    description:
      "Pairing serene minimalism and tactile natural linens with effortless modern amenities for deep rest.",
  },
] as const;

export const DINING_FAQS = [
  {
    question: "IS ALL FOOD AT MARZANA 100% HALAL?",
    answer:
      "Yes. Our entire kitchen is 100% halal-certified and completely alcohol-free, sourcing verified local seafood, poultry, spices, and organic southern produce daily.",
  },
  {
    question: "DO YOU OFFER VEGETARIAN AND DIETARY OPTIONS?",
    answer:
      "Certainly. Traditional Sri Lankan cuisine offers rich plant-based dishes, and our chefs gladly tailor menus for vegetarian, vegan, gluten-free, or young family preferences.",
  },
  {
    question: "CAN NON-RESIDENT GUESTS DINE AT THE HOTEL?",
    answer:
      "We welcome a limited number of non-resident guests for courtyard lunch and candlelit dinner with advance reservation so the sanctuary remains calm and unhurried.",
  },
  {
    question: "CAN I REQUEST PRIVATE FAMILY DINING?",
    answer:
      "Yes. Our secluded arched courtyard alcove and suite verandas can be reserved for private multi-course family dinners or celebration evenings at no extra setup charge.",
  },
] as const;

export const MAIN_FAQS = [
  {
    question: "IS MARZANA MUSLIM-FRIENDLY AND FAMILY-ORIENTED?",
    answer:
      "Yes. MARZANA was conceived from day one around values-led hospitality — offering 100% halal dining, an alcohol-free sanctuary atmosphere, dedicated prayer spaces, and generous family residences.",
  },
  {
    question: "IS HALAL FOOD AVAILABLE THROUGHOUT THE DAY?",
    answer:
      "Every meal served in our courtyard dining room, morning breakfast spread, afternoon tea service, and in-suite dining menu is 100% halal prepared in-house.",
  },
  {
    question: "ARE PRAYER FACILITIES AVAILABLE ON SITE?",
    answer:
      "Yes. Guests enjoy a serene dedicated prayer and reflection room with private ablution (wudu) facilities, alongside a prayer mat, Qibla direction marker, and prayer timetable in every room. Historic Meeran Mosque is also a 4-minute walk away.",
  },
  {
    question: "DO YOU OFFER FAMILY ACCOMMODATION?",
    answer:
      "Our 68 m² Marzana Family Suite features two private bedrooms, an airy living lounge, and space for up to 4–5 guests. Interconnecting rooms can also be arranged for larger families.",
  },
  {
    question: "CAN I REQUEST AIRPORT TRANSFERS FROM COLOMBO?",
    answer:
      "Yes. We arrange private air-conditioned sedan or luxury van transfers along the Southern Expressway directly from Bandaranaike International Airport (CMB) to Galle Fort in approximately 2 hours 15 minutes.",
  },
  {
    question: "WHAT TIME IS CHECK-IN?",
    answer:
      "Standard check-in is from 3:00 PM. If you arrive early in Galle, you are warmly invited to relax in our shaded courtyard with tea while we prepare your suite.",
  },
  {
    question: "WHAT TIME IS CHECK-OUT?",
    answer:
      "Check-out is by 11:00 AM. Late check-out can be requested with our front desk and is accommodated whenever suite availability allows.",
  },
  {
    question: "CAN I MODIFY OR CANCEL MY RESERVATION?",
    answer:
      "Direct bookings enjoy flexible date modifications up to 7 days prior to arrival. Reach our reservations desk by email or WhatsApp and we will take care of any adjustments promptly.",
  },
  {
    question: "IS HIGH-SPEED WI-FI AVAILABLE THROUGHOUT THE PROPERTY?",
    answer:
      "Yes. Complimentary high-speed fibre Wi-Fi reaches all rooms, suites, dining areas, and shaded courtyard lounges.",
  },
  {
    question: "CAN I REQUEST PRIVATE BATHHOUSE OR SPECIAL ARRANGEMENTS?",
    answer:
      "Absolutely. Our travertine herbal bathhouse is reserved exclusively for one guest or family at a time, and our concierge gladly arranges honeymoons, anniversaries, or private heritage tours.",
  },
] as const;
