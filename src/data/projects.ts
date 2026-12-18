export type ProjectCategory = "All" | "Full-stack" | "Frontend" | "Backend / OOP";

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  summary: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  /** Add your deployed URL here (Vercel / Cloudflare Pages) after deploying */
  demoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "traveleasy",
    title: "TravelEasy — Intercity Bus Booking & Fleet Platform",
    role: "Team Leader & Full-stack Architect",
    category: "Full-stack",
    featured: true,
    summary:
      "Production-grade Vexere-style bus ticketing & fleet operations platform (44 PostgreSQL tables) built with Spring Boot 3, Java 21, React, TypeScript, and Cloudflare Workers.",
    highlights: [
      "Led a 6-member engineering team as Architect; designed Domain-Driven Design (DDD) modules and 44-table Supabase PostgreSQL schema.",
      "Built Spring Boot 3 REST APIs, real-time seat selection, PayOS VietQR payments, Leaflet route maps, and QR ticket scanning.",
      "Configured Docker, Playwright E2E regression tests, Swagger OpenAPI 3.0, and Cloudflare Workers edge deployment.",
    ],
    techStack: [
      "Spring Boot 3",
      "Java 21",
      "React 18",
      "TypeScript",
      "PostgreSQL",
      "PayOS",
      "Docker",
      "Cloudflare",
    ],
    githubUrl: "https://github.com/phamcongthanhvn2k6/traveleasy-platform",
    demoUrl: "https://travelessy-app.phamcongt56.workers.dev",
  },
  {
    id: "movie-booking",
    title: "Movie Ticket Booking & Cinema Management",
    role: "Full-stack Developer",
    category: "Full-stack",
    featured: true,
    summary:
      "End-to-end cinema booking platform with real-time showtime/seat selection, online checkout, and an admin analytics dashboard.",
    highlights: [
      "Integrated PayOS payment gateway, JWT authentication (jose), and schema validation with React Hook Form + Zod.",
      "Managed client & server state cleanly using Redux Toolkit and TanStack React Query.",
      "Built admin revenue analytics with Recharts and database seeding/migration scripts.",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Redux Toolkit",
      "React Query",
      "Tailwind CSS",
      "Express",
      "SQL Server / MongoDB",
      "PayOS",
    ],
    githubUrl: "https://github.com/phamcongthanhvn2k6/OJT_Movie-Booking-System",
  },
  {
    id: "bach-hoa-xanh",
    title: "E-Commerce Retail Platform & QA Audit",
    role: "Full-stack & QA Developer",
    category: "Full-stack",
    featured: true,
    summary:
      "Full-stack retail platform modeled after Bach Hoa Xanh with RBAC permissions, inventory tracking, and systematic API/feature QA.",
    highlights: [
      "Implemented product catalog, side-by-side comparison, promotions/coupons wallet, cart, and order tracking.",
      "Built admin modules for suppliers, stock movements, role-based access control (RBAC), and audit logs.",
      "Conducted API & feature auditing with Postman collections, ERD modeling, and Google/Facebook OAuth + Email OTP.",
    ],
    techStack: [
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "SQL",
      "OAuth 2.0",
      "Postman",
    ],
    githubUrl:
      "https://github.com/phamcongthanhvn2k6/PTIT_BachHoaXanh_DamBaoChatLuongPhanMem",
  },
  {
    id: "personal-finance",
    title: "Personal Finance Management Application",
    role: "Frontend Developer",
    category: "Frontend",
    featured: true,
    summary:
      "Interactive personal budgeting and expense-tracking web app with visual financial analytics and smooth UI transitions.",
    highlights: [
      "Built interactive spending charts and budget summaries using Recharts and Tailwind CSS v4.",
      "Added Framer Motion transitions, Cloudinary media uploads, and JWT-authenticated user flows.",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Redux Toolkit",
      "Tailwind CSS",
      "Recharts",
      "Framer Motion",
    ],
    githubUrl:
      "https://github.com/phamcongthanhvn2k6/Project_Personal-finance-management-application",
    demoUrl:
      "https://phamcongthanhvn2k6.github.io/Project_Personal-finance-management-application/",
  },
  {
    id: "meeting-room-java",
    title: "Meeting Room & Office Services System",
    role: "Java Developer",
    category: "Backend / OOP",
    summary:
      "Enterprise office booking & equipment management system built with Java Core and MySQL following strict 3-Tier Architecture.",
    highlights: [
      "Separated concerns across Presentation, Service, and DAO layers using JDBC and MySQL.",
      "Implemented schedule conflict detection, role-based approval workflows, password hashing, and usage reports.",
    ],
    techStack: ["Java", "JDBC", "MySQL", "3-Tier Architecture", "OOP"],
    githubUrl: "https://github.com/phamcongthanhvn2k6",
  },
  {
    id: "food-delivery",
    title: "Food Delivery Platform Demo",
    role: "Frontend Developer",
    category: "Frontend",
    summary:
      "Modern food ordering interface built with TypeScript focusing on responsive restaurant browsing and cart interactions.",
    highlights: [
      "Designed modular UI components for menu filtering, cart updates, and checkout flow.",
    ],
    techStack: ["TypeScript", "React", "Tailwind CSS"],
    githubUrl: "https://github.com/phamcongthanhvn2k6/Food-Delivery-Platform-Demo",
  },
  {
    id: "vocab-app",
    title: "Foreign Language Vocabulary Learning App",
    role: "Developer",
    category: "Frontend",
    summary:
      "Interactive vocabulary practice web application designed to help learners memorize and review foreign language words.",
    highlights: [
      "Implemented topic-based word lists, flashcard practice, and quiz feedback.",
    ],
    techStack: ["JavaScript", "HTML5", "CSS3"],
    githubUrl:
      "https://github.com/phamcongthanhvn2k6/Project-ForeignLanguageVocabularyLearningApp-KS24A-PCT",
  },
];

