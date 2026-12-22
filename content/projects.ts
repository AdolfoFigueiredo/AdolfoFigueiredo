export type ProjectTint = "sand" | "sage" | "sky" | "blush";
export type ProjectIcon = "database" | "layers" | "terminal" | "book";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  context: string;
  description: string;
  highlights: string[];
  stack: string[];
  link?: string;
  tint: ProjectTint;
  icon: ProjectIcon;
  file: string;
  /** Linhas do "cartão de esquema" — substitui o screenshot. */
  snippet: string[];
}

/**
 * Fonte única dos projectos em destaque.
 * O snippet é uma representação simbólica do trabalho, não código real.
 */
export const projects: Project[] = [
  {
    id: "2am-library",
    title: "2AM",
    tagline: "Uma livraria, uma única fonte de verdade.",
    category: "Livraria",
    context: "Projecto académico",
    description:
      "Sistema integrado de gestão de livraria: o cliente vê exactamente o stock que o gestor vê. 18 tabelas, 5 views e 2 stored procedures.",
    highlights: [
      "CRUD de nove módulos com Prisma e validação Zod",
      "sp_ProcessSale: stock, venda e inventário na mesma transacção",
      "Views SQL para relatórios e métricas",
    ],
    stack: ["TypeScript", "Express", "Prisma", "MySQL", "Zod", "Docker"],
    link: "https://github.com/AdolfoFigueiredo/2AM_Library",
    tint: "sand",
    icon: "database",
    file: "sp_ProcessSale.sql",
    snippet: [
      "CREATE PROCEDURE sp_ProcessSale",
      "  START TRANSACTION;",
      "  valida stock de cada linha",
      "  INSERT venda, itens, pagamento",
      "  UPDATE inventário;",
      "  COMMIT;",
    ],
  },
  {
    id: "prumo",
    title: "Prumo",
    tagline: "Do problema ao deploy, sem perder o modelo.",
    category: "Estágios",
    context: "Ciclo completo",
    description:
      "Plataforma de gestão de estágios e formação. Modelei o esquema relacional em equipa e acompanhei o projecto do levantamento do problema ao deploy.",
    highlights: [
      "Modelação PostgreSQL: 21 entidades",
      "Backend NestJS + Prisma, frontend Next.js + React",
      "Deploy self-hosted com Docker e CI/CD",
    ],
    stack: ["TypeScript", "NestJS", "Prisma", "PostgreSQL", "Next.js", "Docker"],
    tint: "sage",
    icon: "layers",
    file: "schema.prisma",
    snippet: [
      "model Estagio {",
      "  id       Int      @id",
      "  aluno    Aluno    @relation",
      "  empresa  Empresa  @relation",
      "  estado   Estado   @default(PENDENTE)",
      "}  // 21 entidades",
    ],
  },
  {
    id: "zentury",
    title: "Zentury",
    tagline: "API, dados e deploy para uma startup.",
    category: "Startup",
    context: "Co-founder & Head of Infrastructure",
    description:
      "Defini a stack e a arquitectura do produto com backend e dados no centro, e construí o núcleo técnico: API, base de dados e deploy.",
    highlights: [
      "Arquitectura do produto com backend e dados no centro",
      "API, base de dados e deployment",
      "Docker, CI/CD e fluxos GitHub",
    ],
    stack: ["TypeScript", "PostgreSQL", "Docker", "GitHub Actions"],
    link: "https://zenturyc.com",
    tint: "sky",
    icon: "terminal",
    file: "compose.yaml",
    snippet: [
      "services:",
      "  api:",
      "    build: .",
      "    depends_on: [db]",
      "  db:",
      "    image: postgres:16",
    ],
  },
];

export interface MoreWork {
  id: string;
  title: string;
  category: string;
  context: string;
  tint: ProjectTint;
  icon: ProjectIcon;
  link?: string;
}

/** Trabalho secundário: editorial, open source e escrita técnica. */
export const moreWork: MoreWork[] = [
  {
    id: "itel-editorial",
    title: "ITEL Editorial",
    category: "Editorial",
    context: "2025 — presente",
    tint: "blush",
    icon: "book",
    link: "/sobre",
  },
  {
    id: "github-activity",
    title: "GitHub Activity CLI",
    category: "Open source",
    context: "Java · terminal",
    tint: "sage",
    icon: "terminal",
    link: "https://github.com/AdolfoFigueiredo/github-activity",
  },
  {
    id: "orm-atrapalha",
    title: "Onde um ORM atrapalha",
    category: "Escrita",
    context: "SQL · Prisma",
    tint: "sand",
    icon: "book",
    link: "/blog/onde-um-orm-atrapalha",
  },
];
