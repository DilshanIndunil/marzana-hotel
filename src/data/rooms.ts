export interface MarzanaRoom {
  slug: string;
  name: string;
  category: string;
  specsLine: string;
  guests: string;
  bed: string;
  size: string;
  price: number;
  priceLabel: string;
  ctaLabel: string;
  shortDescription: string;
  introHeading: string;
  introCopy: string;
  detailsHeading: string;
  detailsCopy: string;
  image: string;
  gallery: [string, string, string];
  includes: string[];
}

export const MARZANA_ROOMS: MarzanaRoom[] = [
  {
    slug: "marzana-classic-room",
    name: "MARZANA CLASSIC ROOM",
    category: "CLASSIC RETREAT",
    specsLine: "2 GUESTS • KING BED • 32 M²",
    guests: "UP TO 2 GUESTS",
    bed: "KING BED",
    size: "32 M²",
    price: 220,
    priceLabel: "$220 / NIGHT",
    ctaLabel: "EXPLORE ROOM",
    shortDescription:
      "A peaceful retreat featuring lime-washed coral walls, handcrafted teak joinery, and quiet courtyard light.",
    introHeading: "A CALM PLACE TO LAND",
    introCopy:
      "Positioned along our upper veranda overlooking the palms, the Marzana Classic Room balances quiet Dutch-period proportions with crisp organic linens and hushed coastal calm.",
    detailsHeading: "THOUGHTFUL DETAILS",
    detailsCopy:
      "Every essential is quietly considered — from warm brass reading lanterns and artisanal Ceylon tea service to a woven prayer mat, Qibla marker, and walk-in limestone rain shower.",
    image: "/images/room-classic.jpg",
    gallery: [
      "/images/room-classic.jpg",
      "/images/intro-courtyard.jpg",
      "/images/dining-breakfast.jpg",
    ],
    includes: [
      "Daily 100% halal courtyard breakfast",
      "King bed with organic cotton linens",
      "Prayer mat & discreet Qibla indicator",
      "Rain shower with coastal herbal amenities",
      "High-speed fibre Wi-Fi & climate control",
    ],
  },
  {
    slug: "marzana-deluxe-suite",
    name: "MARZANA DELUXE SUITE",
    category: "COURTYARD SUITE",
    specsLine: "2 GUESTS • KING BED • 48 M²",
    guests: "UP TO 2 GUESTS",
    bed: "KING BED + LOUNGE",
    size: "48 M²",
    price: 310,
    priceLabel: "$310 / NIGHT",
    ctaLabel: "EXPLORE SUITE",
    shortDescription:
      "More space, natural sunlit arches, and a tranquil private sitting veranda designed for slower, longer stays.",
    introHeading: "ROOM TO SLOW DOWN",
    introCopy:
      "Framed by cobalt-accented handmade cement tiles and tall shuttered doors, the Marzana Deluxe Suite pairs a spacious sleeping chamber with a sunlit private reading salon.",
    detailsHeading: "COMFORT, CONSIDERED",
    detailsCopy:
      "Designed for unhurried afternoons between walks on the ramparts — complete with private in-suite dining setup, bespoke brass tea service, soaking tub, and total courtyard privacy.",
    image: "/images/room-deluxe.jpg",
    gallery: [
      "/images/room-deluxe.jpg",
      "/images/hero-stay.jpg",
      "/images/wellness-bathhouse.jpg",
    ],
    includes: [
      "Daily 100% halal courtyard or in-suite breakfast",
      "Separate sunlit sitting salon & private veranda",
      "Deep limestone soaking tub & rain shower",
      "Prayer mat, Qibla indicator & curated tea pantry",
      "Priority private herbal bathhouse booking",
    ],
  },
  {
    slug: "marzana-family-suite",
    name: "MARZANA FAMILY SUITE",
    category: "TWO-BEDROOM RESIDENCE",
    specsLine: "4 GUESTS • 2 BEDROOMS • 68 M²",
    guests: "UP TO 4 GUESTS",
    bed: "1 KING + 2 TWINS",
    size: "68 M²",
    price: 440,
    priceLabel: "$440 / NIGHT",
    ctaLabel: "EXPLORE FAMILY SUITE",
    shortDescription:
      "A welcoming two-bedroom residence for families, offering generous room to relax, gather, and feel completely at home.",
    introHeading: "SPACE FOR EVERYONE",
    introCopy:
      "Thoughtfully proportioned for parents, children, or travelling relatives, the Marzana Family Suite unites two calm bedrooms around a private vaulted lounge opening toward the garden.",
    detailsHeading: "MADE FOR SHARED MOMENTS",
    detailsCopy:
      "Enjoy private family meals on your veranda, dual bathrooms for unhurried mornings, and quiet privacy screens so every member of the family settles into an effortless coastal pace.",
    image: "/images/room-family.jpg",
    gallery: [
      "/images/room-family.jpg",
      "/images/dining-private.jpg",
      "/images/hero-courtyard.jpg",
    ],
    includes: [
      "Two private bedrooms (1 King + 2 Twins) & central lounge",
      "Daily 100% halal breakfast for all guests",
      "Two limestone bathrooms with rain showers",
      "Family prayer mats, Qibla marker & children’s amenities",
      "Complimentary evening courtyard tea & private concierge",
    ],
  },
];

export const ROOM_AMENITIES = [
  { num: "01", title: "ORGANIC COTTON LINENS & BLACKOUT TIMBER SHUTTERS" },
  { num: "02", title: "COMPLIMENTARY DAILY 100% HALAL COURTYARD BREAKFAST" },
  { num: "03", title: "IN-ROOM PRAYER MAT, QIBLA DIRECTION & PRAYER TIMETABLE" },
  { num: "04", title: "ARTISANAL CEYLON ESTATE TEA & BRASS POURING SERVICE" },
  { num: "05", title: "QUIET CLIMATE CONTROL & CEILING FANS" },
  { num: "06", title: "LIMESTONE RAIN SHOWER & BOTANICAL BATH AMENITIES" },
  { num: "07", title: "HIGH-SPEED FIBRE WI-FI & DISCREET WORK SURFACE" },
  { num: "08", title: "TWICE-DAILY HOUSEKEEPING & EVENING LANTERN TURNDOWN" },
] as const;

export function getRoomBySlug(slug: string): MarzanaRoom | undefined {
  return MARZANA_ROOMS.find((room) => room.slug === slug);
}
