export type TimelineKind = "work" | "education";

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  period: string;
  title: string;
  context: string;
  summary: string;
  highlights: string[];
  stack: string[];
  shared?: string;
}

/**
 * Fonte única do percurso — work e education, ordenada do mais recente/ativo
 * para o mais antigo. Projectos têm o seu próprio ficheiro (content/projects.ts).
 */
export const timeline: TimelineEntry[] = [
  {
    id: "itel-editorial",
    kind: "work",
    period: "Julho de 2025 — Presente",
    title: "Editor Gráfico e Textual",
    context: "ITEL Editorial",
    summary:
      "Editor gráfico e textual desde julho de 2025. Escrita técnica e escrita editorial partilham a mesma disciplina: clareza antes da forma.",
    highlights: [
      "Produção editorial com rigor técnico e visual.",
      "Aplico o mesmo cuidado editorial ao documentar decisões técnicas.",
    ],
    stack: ["Markdown", "Figma", "Google Drive", "Google Docs"],
  },
  {
    id: "startup-cto",
    kind: "work",
    period: "Início de 2024 — Presente",
    title: "Co-founder & Head Of Infrastructure",
    context: "Zentury Corporation",
    summary:
      "No início de 2024 tornei-me co-founder da Zentury Corporation, aplicando os meus conhecimentos para garantir a evolução da nossa startup.",
    highlights: [
      "Defini a stack e a arquitectura do produto, com backend e dados no centro.",
      "Construí o núcleo técnico do produto: API, base de dados e deploy.",
    ],
    stack: ["Docker", "CI/CD", "Github", "Base de Dados", "Infraestrutura"],
    shared: "https://zenturyc.com",
  },
  {
    id: "itel-formation",
    kind: "education",
    period: "2023 — Presente",
    title: "Técnico em Informática",
    context: "ITEL",
    summary:
      "Em 2023 iniciei a minha formação em informática no ITEL, onde escrevi o meu primeiro Hello World em Portugol e descobri um mundo muito mais abrangente do que criar sites ou reparar computadores.",
    highlights: [
      "Primeiro Hello World em Portugol.",
      "Fundamentos de informática, redes e desenvolvimento de software.",
      "Como nos conectar com as diversas áreas do saber.",
    ],
    stack: ["Portugol", "Redes", "Hardware", "Programação", "Sistemas Operativos"],
  },
];
