export const profile = {
  name: "Hassnain Haider",
  portrait: "/images/hassnain-haider.webp",
  location: "Gilgit, Pakistan",
  email: "hasnainhaiderbs2099@gmail.com",
  github: "https://github.com/Hasnainhai",
  linkedin: "https://www.linkedin.com/in/hassnain-haider-549525225/",
  cv: "/Hassnain-Haider-CV.pdf",
  site: "https://portfolio-tau-flame-25.vercel.app/",
};
export const researchURL =
  profile.github + "/section23-onnx-freertos-experiments";

export const filters = [
  "All projects",
  "Mobility",
  "Commerce",
  "Services",
] as const;
export type Category = Exclude<(typeof filters)[number], "All projects">;
export type Project = {
  id: string;
  name: string;
  group: Category;
  type: string;
  summary: string;
  detail: string;
  tools: string[];
  color: string;
  demo?: 1 | 2 | 3 | 4 | 5 | 6;
  link?: { label: string; href: string };
};

// Recording numbers belong to the actual app in the footage, never the list order.
export const projects: Project[] = [
  {
    id: "karakoram",
    name: "Karakoram Cabs",
    group: "Mobility",
    type: "Ride booking",
    summary:
      "Choose a destination in Gilgit and check the route before requesting a cab.",
    detail:
      "I built the booking flow around the map. Riders can see the pickup point, destination and suggested fare together before they send a request. The demo follows a trip to Gilgit Airport.",
    tools: ["Flutter", "Dart", "Google Maps"],
    color: "peach",
    demo: 1,
  },
  {
    id: "citta",
    name: "Citta23",
    group: "Commerce",
    type: "Grocery & retail",
    summary: "Grocery and fashion shopping in a single mobile storefront.",
    detail:
      "I worked on the shopping flow from browsing a category to reviewing a basket. Shoppers can switch between food and fashion, add items from a product card and change quantities before checkout.",
    tools: ["Flutter", "Product catalogue", "Cart"],
    color: "rose",
    demo: 2,
  },
  {
    id: "emos",
    name: "Emos",
    group: "Services",
    type: "Healthcare",
    summary:
      "A way for patients to find hospitals, compare doctors and book appointments.",
    detail:
      "The booking flow connects patient selection, hospital search and available times. I worked on the screens that take someone from the directory to a specific doctor and appointment slot.",
    tools: ["Flutter", "Search", "Scheduling"],
    color: "mint",
    demo: 6,
  },
  {
    id: "gemini",
    name: "Gemini Secure",
    group: "Services",
    type: "Community access",
    summary: "Visitor approvals and live access logs for gated communities.",
    detail:
      "At NextGen Studio, I built visitor approval screens, access logs and permissions for six user roles. I integrated REST APIs and WebSockets so residents and security staff could see updates as they happened.",
    tools: ["Flutter", "WebSockets", "REST APIs"],
    color: "lilac",
    link: {
      label: "View on Google Play",
      href: "https://play.google.com/store/apps/details?id=com.geminisecure.nextgen",
    },
  },
  {
    id: "wave",
    name: "Wave Rider & Wave Driver",
    group: "Mobility",
    type: "Live ride tracking",
    summary:
      "Two apps that keep the rider and driver in sync throughout a trip.",
    detail:
      "At Wave Solutions, I worked on both sides of the journey. I integrated Google Maps with Firebase Realtime Database for live tracking and built an administration panel for user accounts, content and permissions.",
    tools: ["Flutter", "GetX", "Firebase", "Google Maps"],
    color: "blue",
  },
  {
    id: "sawari",
    name: "Sawari.pk",
    group: "Mobility",
    type: "Final-year project",
    summary:
      "A ride booking and driver tracking platform for my computer science degree.",
    detail:
      "For my final-year project at Karakoram International University, I built a platform that connects passengers with drivers. Seeing how quickly a location update can become outdated led me to think more closely about timing in software.",
    tools: ["Flutter", "Provider", "Dart"],
    color: "butter",
    link: {
      label: "View source on GitHub",
      href: profile.github + "/sawari.pk",
    },
  },
  {
    id: "nanny",
    name: "Nanny Fairy",
    group: "Services",
    type: "Care marketplace",
    summary: "A weekly availability planner for people offering care services.",
    detail:
      "I worked on a service marketplace where providers can find nearby requests and manage their schedule. The availability editor lets them choose different morning, afternoon and evening slots for each day.",
    tools: ["Flutter", "Scheduling", "Marketplace"],
    color: "lilac",
    demo: 5,
  },
  {
    id: "zarozar",
    name: "ZaroZar",
    group: "Commerce",
    type: "Multi-vendor shopping",
    summary:
      "Search across categories and browse products from multiple sellers.",
    detail:
      "I connected the storefront to APIs for products and stores. A shopper can search the catalogue, explore a seller’s selection and add products to a shared basket.",
    tools: ["Flutter", "REST APIs", "Search"],
    color: "butter",
    demo: 3,
  },
  {
    id: "rajasthan",
    name: "Rajasthan Dry Fruit House",
    group: "Commerce",
    type: "Food retail",
    summary:
      "A mobile shop for dry fruits, nuts and snacks with order tracking.",
    detail:
      "I worked on the catalogue, basket and order history. Customers can browse by category, review the total and follow an order through its different stages.",
    tools: ["Flutter", "REST APIs", "Order tracking"],
    color: "peach",
    demo: 4,
    link: {
      label: "View on Google Play",
      href: "https://play.google.com/store/apps/details?id=com.rjfruits",
    },
  },
  {
    id: "carlo",
    name: "Carlo",
    group: "Services",
    type: "Freelance project",
    summary: "A subscription service for families booking local help.",
    detail:
      "As a freelance mobile developer, I built and deployed the app for families looking for services such as cleaning, tutoring and fitness classes. I integrated Stripe and PayPal for subscriptions, recurring billing and invoices.",
    tools: ["Flutter", "Stripe", "PayPal"],
    color: "mint",
  },
];

export const experience = [
  [
    "2020 – Present",
    "Freelance mobile developer",
    "Fiverr & Upwork",
    "I take apps from design through testing and release, including Carlo, a home services marketplace.",
  ],
  [
    "Mar – Aug 2026",
    "Flutter developer",
    "Linkopify",
    "Built reusable Android and iOS components and connected third-party services to the apps.",
  ],
  [
    "Sep 2025 – May 2026",
    "Flutter developer",
    "NextGen Studio",
    "Built permissions, visitor approvals and live notifications for Gemini Secure.",
  ],
  [
    "Jan – Jun 2025",
    "Mobile developer",
    "Wave Solutions",
    "Developed ride tracking for Wave Rider and Wave Driver, along with their administration panel.",
  ],
  [
    "May – Nov 2024",
    "IT project coordinator",
    "GBMarketers",
    "Coordinated project schedules and tracked risks, progress and unresolved issues.",
  ],
  [
    "Dec 2023 – Jun 2024",
    "Mobile development trainer",
    "Intraklink Technologies",
    "Taught practical workshops and reviewed students’ projects in Gilgit.",
  ],
] as const;
