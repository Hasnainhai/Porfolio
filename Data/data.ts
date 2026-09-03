from pathlib import Path

content = r'''export const BaseInfo = {
  name: "HASSNAIN HAIDER",
  position: "Flutter Developer | Mobile Application Developer",
  description:
    "Mobile Application Developer with 5+ years of experience building scalable Android and iOS applications using Flutter and Dart. Skilled in MVVM, clean architecture, Bloc, Riverpod, GetX, REST APIs, WebSockets, Firebase, and third-party integrations. Experienced in delivering secure, high-performance applications deployed on Google Play Store and Apple App Store.",
  profilePic: "/images/hero1.png",
};

export const aboutInfo = {
  title: "Building Scalable Mobile Experiences with Flutter",
  description:
    "Hi, I'm Hassnain Haider, a Mobile Application Developer with 5+ years of experience building scalable Android and iOS applications using Flutter and Dart. I specialize in clean architecture, MVVM, state management, REST API and WebSocket integration, Firebase services, responsive UI, performance optimization, and third-party SDK integrations.",
  client: "7+",
  experience: "5+",
  project: "15+",
  website: "5+",
};

export const servicesData = [
  {
    id: 1,
    title: "Mobile App Development",
    description:
      "Scalable cross-platform Android and iOS applications built with Flutter and Dart.",
    icon: "/images/s1.png",
  },
  {
    id: 2,
    title: "E-commerce Apps",
    description:
      "Secure shopping applications with product catalogs, cart flows, orders, vendor modules, and payments.",
    icon: "/images/s2.png",
  },
  {
    id: 3,
    title: "API Integration",
    description:
      "Reliable REST API and WebSocket integration for scalable, real-time mobile experiences.",
    icon: "/images/s3.png",
  },
  {
    id: 4,
    title: "UI/UX Implementation",
    description:
      "Responsive, reusable interfaces converted from Figma and modern product designs.",
    icon: "/images/s4.png",
  },
  {
    id: 5,
    title: "Firebase Solutions",
    description:
      "Firebase Authentication, Firestore, Realtime Database, and Cloud Messaging integrations.",
    icon: "/images/s5.png",
  },
  {
    id: 6,
    title: "Real-Time Features",
    description:
      "Live tracking, notifications, chat, synchronization, and real-time application updates.",
    icon: "/images/s6.png",
  },
  {
    id: 7,
    title: "Performance Optimization",
    description:
      "App optimization focused on responsiveness, reliability, network efficiency, and maintainability.",
    icon: "/images/s7.png",
  },
  {
    id: 8,
    title: "App Deployment & Maintenance",
    description:
      "Production-ready Android and iOS builds, debugging, testing, maintenance, and release support.",
    icon: "/images/s8.png",
  },
];

export const projectData = [
  {
    id: 1,
    title: "Gemini Secure - Gated Community & Security Management",
    url: "https://play.google.com/store/apps/details?id=com.geminisecure.nextgen&pcampaignid=web_share",
    video: "/videos/project1.mp4",
  },
  {
    id: 2,
    title: "Rajasthan Dry Fruits House - E-Commerce Application",
    url: "https://play.google.com/store/apps/details?id=com.rjfruits&hl=en",
    video: "/videos/project2.mp4",
  },
  {
    id: 3,
    title: "Citta23 - Grocery Delivery & Seller Center",
    url: "https://play.google.com/store/apps/details?id=br.com.w12.programafm&hl=en",
    video: "/videos/project3.mp4",
  },
  {
    id: 4,
    title: "Nanny Fairy - Subscription-Based Service Marketplace",
    url: "https://github.com/IntralinkTechnology/nanny_fairy",
    video: "/videos/project4.mp4",
  },
  {
    id: 5,
    title: "Wave Rider - Ride Booking Application",
    url: "https://github.com/Hasnainhai",
    video: "/videos/project5.mp4",
  },
  {
    id: 6,
    title: "ZaroZar - Multi-Vendor E-Commerce Application",
    url: "https://github.com/Hasnainhai/Zarozar",
    video: "/videos/project6.mp4",
  },
];

export const skillsData = [
  {
    id: 1,
    title: "Flutter",
    image: "/images/flutter.jpeg",
    percent: "95%",
  },
  {
    id: 2,
    title: "Dart",
    image: "/images/dart.jpeg",
    percent: "95%",
  },
  {
    id: 3,
    title: "Android",
    image: "/images/android.jpeg",
    percent: "85%",
  },
  {
    id: 4,
    title: "iOS",
    image: "/images/ios.jpeg",
    percent: "80%",
  },
  {
    id: 5,
    title: "Kotlin",
    image: "/images/kotlin.jpeg",
    percent: "70%",
  },
  {
    id: 6,
    title: "Swift",
    image: "/images/swift.jpeg",
    percent: "65%",
  },
  {
    id: 7,
    title: "Firebase",
    image: "/images/firebase.svg",
    percent: "85%",
  },
  {
    id: 8,
    title: "REST APIs",
    image: "/images/api.jpeg",
    percent: "90%",
  },
  {
    id: 9,
    title: "WebSockets",
    image: "/images/api.jpeg",
    percent: "80%",
  },
  {
    id: 10,
    title: "SQLite",
    image: "/images/sqlite.jpeg",
    percent: "60%",
  },
];

export const clientReviews = [
  {
    name: "Client Review",
    review:
      "Delivered reliable mobile features with strong communication, clean implementation, and attention to detail.",
    rating: 5,
    profession: "Project Client",
    image: "/images/u1.jpg",
  },
  {
    name: "Client Review",
    review:
      "Strong Flutter development skills with a focus on responsive UI, APIs, and production-ready mobile applications.",
    rating: 5,
    profession: "Business Client",
    image: "/images/u2.jpg",
  },
  {
    name: "Client Review",
    review:
      "Professional development workflow, good debugging skills, and consistent delivery across mobile projects.",
    rating: 5,
    profession: "Product Client",
    image: "/images/u3.jpg",
  },
  {
    name: "Client Review",
    review:
      "Experienced in turning product requirements into scalable and maintainable Flutter applications.",
    rating: 5,
    profession: "Project Manager",
    image: "/images/u4.jpg",
  },
];

export const blogs = [
  {
    id: 1,
    title: "Flutter App Architecture: MVVM and Clean Architecture",
    summary:
      "Practical approaches to structuring maintainable and scalable Flutter applications using modern architecture patterns.",
    date: "2026",
    image: "/images/b1.jpg",
    url: "https://docs.flutter.dev/app-architecture",
  },
  {
    id: 2,
    title: "Flutter State Management with Bloc, Riverpod and GetX",
    summary:
      "A practical overview of state management approaches for building predictable and maintainable Flutter applications.",
    date: "2026",
    image: "/images/b2.jpg",
    url: "https://docs.flutter.dev/data-and-backend/state-mgmt",
  },
  {
    id: 3,
    title: "Building Reliable Flutter Apps with REST APIs",
    summary:
      "Best practices for API integration, error handling, networking, and responsive mobile experiences.",
    date: "2026",
    image: "/images/b3.jpg",
    url: "https://docs.flutter.dev/cookbook/networking",
  },
];

export const contactData = {
  phone: "03129739152",
  email: "hasnainhaider7676@gmail.com",
  address: "Islamabad, Pakistan",
  github: "https://github.com/Hasnainhai",
  linkedin: "https://www.linkedin.com/in/hassnain-haider-549525225/",
  website: "https://portfolio-tau-flame-25.vercel.app/",
};
'''

path = Path("/mnt/data/portfolioData_updated.js")
path.write_text(content, encoding="utf-8")
print(f"Created: {path}")
print(f"Size: {path.stat().st_size} bytes")
