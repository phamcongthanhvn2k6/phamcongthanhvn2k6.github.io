export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript (ES6+)", "Java", "Python", "C++", "SQL", "HTML5", "CSS3"],
  },
  {
    category: "Frontend",
    items: ["React 19", "Redux Toolkit", "React Query", "React Router", "Tailwind CSS v4", "Recharts", "Zod"],
  },
  {
    category: "Backend & Databases",
    items: ["Node.js", "Express", "RESTful APIs", "SQL Server", "MySQL", "MongoDB", "JDBC"],
  },
  {
    category: "Auth, Payments & QA",
    items: ["JWT (jose)", "Google/Facebook OAuth", "PayOS Gateway", "Postman", "Git / GitHub", "Agile / Scrum"],
  },
];

