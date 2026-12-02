export const site = {
  name: "SA Family Travel",
  url: "https://safamilytravel.co",
  tagline: "Welcome to SA family travel where your family's dreams are made reality",
  phone: ["+27 78 444 4949", "+27 73 140 0341"],
  emails: ["jay@safamilytravel.com", "marketing@safamilytravel.com"],
  instagram: "https://www.instagram.com/safamilytravel_/",
  location: "Pretoria, South Africa",
  // Web-prepared derivative of the attached icon; replace with the original
  // binary when available. See README for asset provenance.
  logo: "/images/brand-icon.png" as string | null,
  enquiryEmail: process.env.NEXT_PUBLIC_ENQUIRY_EMAIL?.trim() || null,
};

export const travelOptions = [
  {
    id: "self-drive",
    title: "Self-drive",
    description: "Take the scenic route, with handpicked stays along the way.",
    // Jonas Stolle: https://unsplash.com/photos/a-car-driving-down-a-winding-mountain-road-DgPv3A3ODVM
    image: {
      src: "/images/travel-options/self-drive.webp",
      alt: "A car rounds a bend on Chapman’s Peak Drive",
    },
  },
  {
    id: "fly-in",
    title: "Fly-in safaris",
    description: "Spend less time travelling and more time in the wilderness.",
    // Jared Watney: https://unsplash.com/photos/white-and-blue-boat-on-beach-during-daytime-GSMt0Jlsn-s
    image: {
      src: "/images/travel-options/fly-in.webp",
      alt: "Light aircraft parked below the Kammannasie Mountains at sunrise",
    },
  },
  {
    id: "guided",
    title: "Guided tours",
    description: "Discover the landscapes and stories with someone who knows them well.",
    // Gilley Aguilar: https://unsplash.com/photos/people-on-a-safari-game-drive-at-sunset-09vynThd8EI
    image: {
      src: "/images/travel-options/guided.webp",
      alt: "Guests looking through binoculars from a safari vehicle in Madikwe",
    },
  },
  {
    id: "bespoke",
    title: "Bespoke trips",
    description: "Make the journey your own, from the first stop to the last.",
    // Tayla Brand: https://unsplash.com/photos/a-group-of-people-sitting-on-top-of-a-sandy-beach-sZdVWNU-e-o
    image: {
      src: "/images/travel-options/bespoke.webp",
      alt: "Friends watching the sun set from the dunes at Sardinia Bay",
    },
  },
] as const;

export const partners = [
  { name: "Pezula Private Residence Club", logo: "/images/partners/pezula.png" },
  { name: "Cape Grace", logo: "/images/partners/cape-grace.png" },
  { name: "Morukuru Family", logo: "/images/partners/morukuru.png" },
  { name: "The Silo Hotel", logo: "/images/partners/the-silo.png" },
  { name: "Birkenhead House", logo: "/images/partners/birkenhead-house.png" },
  { name: "Royal Malewane", logo: "/images/partners/royal-malewane.png" },
  { name: "Monwana", logo: "/images/partners/monwana.png" },
  { name: "Chapman's Peak Beach Hotel", logo: "/images/partners/chapmans-peak.png" },
  { name: "Madikwe Hills", logo: "/images/partners/madikwe-hills.png" },
  { name: "Singita", logo: "/images/partners/singita.png" },
  { name: "Sabi Sabi", logo: "/images/partners/sabi-sabi.png" },
  { name: "The Royal Portfolio", logo: "/images/partners/the-royal-portfolio.png" },
  { name: "Kings Camp", logo: "/images/partners/kings-camp.png" },
  { name: "&Beyond", logo: "/images/partners/beyond.png" },
  { name: "Simbavati", logo: "/images/partners/simbavati.png" },
  { name: "Tintswalo Atlantic", logo: "/images/partners/tintswalo-atlantic.png" },
  { name: "Tintswalo Safari", logo: "/images/partners/tintswalo-safari.png" },
  { name: "The Plettenberg", logo: "/images/partners/the-plettenberg.png" },
  { name: "Delaire Graff", logo: "/images/partners/delaire-graff.png" },
  { name: "Madikwe Safari Lodge", logo: "/images/partners/madikwe-safari-lodge.png" },
  { name: "Grootbos", logo: "/images/partners/grootbos.png" },
  { name: "Rare Earth", logo: "/images/partners/rare-earth.png" },
  { name: "The Twelve Apostles", logo: "/images/partners/the-twelve-apostles.png" },
  { name: "The Oyster Box", logo: "/images/partners/the-oyster-box.png" },
];
