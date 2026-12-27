export type ProjectTint = "sand" | "sage" | "sky" | "blush";
export type ProjectIcon = "database" | "layers" | "terminal" | "book" | "ball";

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
    id: "flyone",
    title: "FLYONE",
    tagline: "Site e painel de gestão para uma equipa de Futebol 7.",
    category: "Desporto",
    context: "Site & painel de gestão",
    description:
      "Site público e painel de gestão da equipa FLYONE (Futebol 7): notícias, jogos e resultados, plantel, galeria, pedidos de jogo e confirmação de presenças, com perfis multiuso e geração de publicações para redes sociais.",
    highlights: [
      "Site público com notícias, jogos, resultados, plantel e galeria",
      "Painel de gestão com pedidos de jogo, presenças e perfis multiuso",
      "Auth, RLS e Storage no Supabase; validação com Zod e Server Actions",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Zod"],
    link: "https://flyonefc.adolfofigueiredo.me",
    tint: "blush",
    icon: "ball",
    file: "schema.sql",
    snippet: [
      "create table jogos (",
      "  id       uuid primary key,",
      "  equipa   text not null,",
      "  estado   text default 'agendado',",
      "  kickoff  timestamptz",
      ");  -- RLS activo",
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
