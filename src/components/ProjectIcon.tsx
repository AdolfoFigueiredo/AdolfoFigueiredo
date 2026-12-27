import type { ProjectIcon as ProjectIconName } from "@content/projects";

/** Ícones genéricos e substituíveis — sem dependências externas. */
export default function ProjectIcon({ name }: { name: ProjectIconName }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "database") {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
        <path d="M4.5 5.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
        <path d="M4.5 11.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
      </svg>
    );
  }

  if (name === "layers") {
    return (
      <svg {...common}>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 16 9 5 9-5" />
      </svg>
    );
  }

  if (name === "terminal") {
    return (
      <svg {...common}>
        <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
        <path d="m7 9 3 3-3 3M12.5 15H17" />
      </svg>
    );
  }

  if (name === "ball") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m12 8.2 3.1 2.2-1.2 3.6h-3.8L8.9 10.4 12 8.2Z" />
        <path d="m12 8.2-.5-4.7M15.1 10.4l4.5-1.4M13.9 14l2.8 3.9M10.1 14l-2.8 3.9M8.9 10.4 4.4 9" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M12 6.5C10 5 7.5 4.5 4 4.5v13c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2v-13c-3.5 0-6 .5-8 2Z" />
      <path d="M12 6.5v13" />
    </svg>
  );
}
