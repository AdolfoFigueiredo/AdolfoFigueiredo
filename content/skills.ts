export const skills: { category: string; items: string[] }[] = [
  {
    category: "Linguagens",
    items: ["TypeScript", "Java", "SQL", "Python", "C"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "NestJS", "Spring Boot", "FastAPI"],
  },
  {
    category: "Frontend",
    items: ["Next.js", "React", "Tailwind", "HTML", "CSS"],
  },
  {
    category: "Dados",
    items: [
      "PostgreSQL",
      "MySQL / MariaDB",
      "Prisma",
      "Views",
      "Stored Procedures",
      "Modelação relacional",
    ],
  },
  {
    category: "Infraestrutura",
    items: ["Docker", "GitHub Actions", "Linux", "Git", "CI/CD"],
  },
];

/** Prática de engenharia — apresentada como processo, não como lista de tags. */
export const howIWork: { title: string; description: string }[] = [
  {
    title: "Domínio",
    description:
      "Regras de negócio tornam-se entidades e relações antes de escolher a stack. O modelo vem primeiro.",
  },
  {
    title: "Dados",
    description:
      "SQL é ferramenta de primeira classe: views, stored procedures e índices compostos fazem parte do desenho.",
  },
  {
    title: "API",
    description:
      "ORM para CRUD tipado e relações; transacções e atomicidade no lugar onde os dados vivem.",
  },
  {
    title: "Deploy",
    description:
      "Containerização, CI/CD e infraestrutura para fechar o ciclo: problema, modelo, implementação, deploy.",
  },
];
