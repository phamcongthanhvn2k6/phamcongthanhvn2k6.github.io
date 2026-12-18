export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  type: "Certificate" | "Achievement";
  description: string;
  credentialUrl?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "rikkei-frontend",
    title: "Front-end Development Certificate",
    issuer: "Rikkei Education",
    year: "2024",
    type: "Certificate",
    description:
      "Completed intensive front-end engineering training covering HTML5, CSS3, JavaScript, ReactJS, responsive design, and real-world project workflows.",
  },
  {
    id: "ptit-hackathon",
    title: "Consolation Prize – University Hackathon",
    issuer: "Posts and Telecommunications Institute of Technology (PTIT HCMC)",
    year: "2024",
    type: "Achievement",
    description:
      "Collaborated in a team under time constraints to prototype and pitch a working software solution.",
  },
];

