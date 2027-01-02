export type GarmentCategory = "Blouse" | "Kurti" | "Suit & Salwar" | "Lehenga";

export interface DesignItem {
  id: string;
  title: string;
  category: GarmentCategory;
  styleTag: string;
  basePrice: number;
  turnaroundDays: number;
  description: string;
  gradientClass: "blouse" | "kurti" | "suit" | "lehenga";
}

export interface TailorProfile {
  id: string;
  name: string;
  city: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  completedOrders: number;
  startingPrice: number;
  available: boolean;
  verified: boolean;
  specialties: GarmentCategory[];
  bio: string;
  priceList: { garment: GarmentCategory; price: number }[];
  reviews: { customer: string; rating: number; comment: string }[];
}

export type OrderStage =
  | "Pickup Scheduled"
  | "Measurement Taken"
  | "Stitching in Progress"
  | "Quality Check"
  | "Out for Delivery"
  | "Delivered";

export interface OrderItem {
  id: string;
  customerName: string;
  tailorName: string;
  designTitle: string;
  category: GarmentCategory;
  amount: number;
  paymentMethod: "Razorpay" | "UPI";
  paymentStatus: "Paid" | "Pending";
  stage: OrderStage;
  pickupDate: string;
  deliveryDate: string;
  notificationChannel: "WhatsApp" | "SMS";
}

export const DESIGNS: DesignItem[] = [
  {
    id: "d-blouse-1",
    title: "Royal Boat-Neck Zari Blouse",
    category: "Blouse",
    styleTag: "Designer Festive",
    basePrice: 850,
    turnaroundDays: 4,
    description:
      "Tailored boat-neck silhouette with princess cut, back keyhole, and custom piping.",
    gradientClass: "blouse",
  },
  {
    id: "d-blouse-2",
    title: "Classic Padded Sweetheart Blouse",
    category: "Blouse",
    styleTag: "Bridal & Party",
    basePrice: 950,
    turnaroundDays: 5,
    description:
      "Structured sweetheart neckline with dori tie-up and comfortable cotton lining.",
    gradientClass: "blouse",
  },
  {
    id: "d-kurti-1",
    title: "A-Line Chikankari Everyday Kurti",
    category: "Kurti",
    styleTag: "Daily Comfort",
    basePrice: 550,
    turnaroundDays: 3,
    description:
      "Breathable A-line cut with mandarin collar, side pockets, and neat French seams.",
    gradientClass: "kurti",
  },
  {
    id: "d-kurti-2",
    title: "Anarkali Flared Festive Kurti",
    category: "Kurti",
    styleTag: "Festive Wear",
    basePrice: 1100,
    turnaroundDays: 5,
    description:
      "16-kali flared Anarkali kurti with gota detailing and custom sleeve length.",
    gradientClass: "kurti",
  },
  {
    id: "d-suit-1",
    title: "Patiala Suit & Dupatta Finishing",
    category: "Suit & Salwar",
    styleTag: "Traditional Ethnic",
    basePrice: 1200,
    turnaroundDays: 5,
    description:
      "Crisp pleated Patiala salwar paired with fitted kameez and picot-finished dupatta.",
    gradientClass: "suit",
  },
  {
    id: "d-suit-2",
    title: "Straight Kurta & Palazzo Set",
    category: "Suit & Salwar",
    styleTag: "Office & Casual",
    basePrice: 980,
    turnaroundDays: 4,
    description:
      "Tailored straight kurta with side slits and wide-leg elasticated palazzo.",
    gradientClass: "suit",
  },
  {
    id: "d-lehenga-1",
    title: "Bridal Velvet Can-Can Lehenga",
    category: "Lehenga",
    styleTag: "Bridal Couture",
    basePrice: 3200,
    turnaroundDays: 10,
    description:
      "Heavy bridal lehenga stitching with double can-can layers, latkan, and fitted choli.",
    gradientClass: "lehenga",
  },
  {
    id: "d-lehenga-2",
    title: "Floral Organza Sangeet Lehenga",
    category: "Lehenga",
    styleTag: "Occasion Wear",
    basePrice: 2100,
    turnaroundDays: 7,
    description:
      "Lightweight pleated organza skirt with concealed zip and tailored crop blouse.",
    gradientClass: "lehenga",
  },
];

export const TAILORS: TailorProfile[] = [
  {
    id: "sunita-sharma",
    name: "Sunita Sharma",
    city: "Jaipur",
    experienceYears: 9,
    rating: 4.9,
    reviewCount: 142,
    completedOrders: 380,
    startingPrice: 550,
    available: true,
    verified: true,
    specialties: ["Blouse", "Lehenga"],
    bio: "Specialist in bridal blouses, princess-cut fittings, and heavy can-can lehengas with 9 years of boutique experience.",
    priceList: [
      { garment: "Blouse", price: 750 },
      { garment: "Lehenga", price: 2400 },
      { garment: "Kurti", price: 550 },
    ],
    reviews: [
      {
        customer: "Ananya R.",
        rating: 5,
        comment: "Blouse fitting bilkul perfect thi, zero alteration needed!",
      },
      {
        customer: "Meera K.",
        rating: 5,
        comment: "Time par delivery mili aur finishing bahut neat thi.",
      },
    ],
  },
  {
    id: "rukhsar-begum",
    name: "Rukhsar Begum",
    city: "Lucknow",
    experienceYears: 12,
    rating: 4.8,
    reviewCount: 198,
    completedOrders: 520,
    startingPrice: 500,
    available: true,
    verified: true,
    specialties: ["Kurti", "Suit & Salwar"],
    bio: "Master artisan from Lucknow specializing in Chikankari kurtis, Patiala suits, and custom ethnic daily wear.",
    priceList: [
      { garment: "Kurti", price: 500 },
      { garment: "Suit & Salwar", price: 950 },
      { garment: "Blouse", price: 650 },
    ],
    reviews: [
      {
        customer: "Priya S.",
        rating: 5,
        comment: "Mere suit ki stitching aur palazzo fitting bahut comfortable hai.",
      },
    ],
  },
  {
    id: "kavita-patel",
    name: "Kavita Patel",
    city: "Ahmedabad",
    experienceYears: 7,
    rating: 4.7,
    reviewCount: 89,
    completedOrders: 240,
    startingPrice: 600,
    available: false,
    verified: true,
    specialties: ["Lehenga", "Blouse", "Suit & Salwar"],
    bio: "Festive wear and Navratri chaniya-choli specialist known for intricate piping, latkans, and flared cuts.",
    priceList: [
      { garment: "Blouse", price: 800 },
      { garment: "Suit & Salwar", price: 1100 },
      { garment: "Lehenga", price: 2200 },
    ],
    reviews: [
      {
        customer: "Neha D.",
        rating: 5,
        comment: "Sangeet lehenga ka flare aur fitting kamaal ka tha.",
      },
    ],
  },
  {
    id: "rekha-verma",
    name: "Rekha Verma",
    city: "Indore",
    experienceYears: 6,
    rating: 4.8,
    reviewCount: 74,
    completedOrders: 195,
    startingPrice: 480,
    available: true,
    verified: true,
    specialties: ["Kurti", "Blouse", "Suit & Salwar"],
    bio: "Fast turnaround specialist for office kurtis, everyday salwar sets, and designer back-neck blouses.",
    priceList: [
      { garment: "Kurti", price: 480 },
      { garment: "Blouse", price: 680 },
      { garment: "Suit & Salwar", price: 920 },
    ],
    reviews: [
      {
        customer: "Shreya M.",
        rating: 5,
        comment: "3 din mein kurti stitch karke doorstep par deliver kar di!",
      },
    ],
  },
];

export const ORDER_STAGES: OrderStage[] = [
  "Pickup Scheduled",
  "Measurement Taken",
  "Stitching in Progress",
  "Quality Check",
  "Out for Delivery",
  "Delivered",
];

export const SAMPLE_ORDERS: OrderItem[] = [
  {
    id: "ORD-1042",
    customerName: "Ananya Rao",
    tailorName: "Sunita Sharma",
    designTitle: "Royal Boat-Neck Zari Blouse",
    category: "Blouse",
    amount: 850,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    stage: "Stitching in Progress",
    pickupDate: "02 Jan 2027",
    deliveryDate: "06 Jan 2027",
    notificationChannel: "WhatsApp",
  },
  {
    id: "ORD-1041",
    customerName: "Priya Singh",
    tailorName: "Rukhsar Begum",
    designTitle: "Patiala Suit & Dupatta Finishing",
    category: "Suit & Salwar",
    amount: 1200,
    paymentMethod: "Razorpay",
    paymentStatus: "Paid",
    stage: "Measurement Taken",
    pickupDate: "01 Jan 2027",
    deliveryDate: "06 Jan 2027",
    notificationChannel: "SMS",
  },
  {
    id: "ORD-1038",
    customerName: "Neha Desai",
    tailorName: "Kavita Patel",
    designTitle: "Floral Organza Sangeet Lehenga",
    category: "Lehenga",
    amount: 2100,
    paymentMethod: "Razorpay",
    paymentStatus: "Paid",
    stage: "Delivered",
    pickupDate: "24 Dec 2026",
    deliveryDate: "31 Dec 2026",
    notificationChannel: "WhatsApp",
  },
];

export const PENDING_TAILOR_APPLICATIONS = [
  {
    id: "APP-201",
    name: "Meenakshi Devi",
    city: "Varanasi",
    experience: "8 years",
    specialty: "Banarasi Blouse & Lehenga",
    status: "Pending Verification",
  },
  {
    id: "APP-202",
    name: "Farida Khan",
    city: "Bhopal",
    experience: "5 years",
    specialty: "Kurti & Palazzo Sets",
    status: "Pending Verification",
  },
];
