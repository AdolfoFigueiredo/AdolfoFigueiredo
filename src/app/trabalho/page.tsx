import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { projects, moreWork, type Project } from "@content/projects";
import { site } from "@content/site";
import SectionHead from "@/components/SectionHead";
import ProjectIcon from "@/components/ProjectIcon";
import SchemaWindow from "@/components/SchemaWindow";

export const metadata: Metadata = {
  title: "Trabalho",
  description:
    "Projectos de Adolfo Figueiredo: sistemas, dados e ferramentas do problema ao deploy.",
};

export default function WorkPage() {
  return (
    <>
      <section className="section section--flush page-head">
        <div className="container">
          <p className="eyebrow reveal">
            <span className="eyebrow__mark">{"//"}</span> trabalho
          </p>
          <h1 className="t-display page-head__title reveal">
            O que construí e <em className="accent-italic">porquê</em>.
          </h1>
          <p className="t-body section__lead reveal">
            Sistemas com ciclo completo: problema, modelo de dados, implementação e deploy.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead title="Em destaque" />
          <div className="product-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Mais trabalho" />
          <ol className="work-list">
            {moreWork.map((item, index) => (
              <li
                className="work-row reveal"
                key={item.id}
                style={{ "--tint": `var(--tint-${item.tint})` } as CSSProperties}
              >
                {item.link ? (
                  <a
                    className="work-row__link"
                    href={item.link}
                    {...(item.link.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <span className="work-row__num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="work-row__title">{item.title}</span>
                    <span className="work-row__meta">
                      <span>{item.category}</span>
                      <span>{item.context}</span>
                    </span>
                    <span className="work-row__arrow" aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <div className="work-row__link">
                    <span className="work-row__num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="work-row__title">{item.title}</span>
                    <span className="work-row__meta">
                      <span>{item.category}</span>
                      <span>{item.context}</span>
                    </span>
                  </div>
                )}
                <span className="work-row__preview" aria-hidden="true">
                  <ProjectIcon name={item.icon} />
                  <span>{item.category}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHead title="Tem um problema complexo?" />
          <p className="t-body section__lead">
            Gosto de desenhar arquitecturas eEscrever SQL que não precisa de truques para compensar.
          </p>
          <div className="cta__actions" style={{ marginTop: 24 }}>
            <a className="btn btn--primary" href={`mailto:${site.email}`}>
              Vamos conversar
            </a>
            <Link className="btn" href="/sobre">
              Sobre mim
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const content = (
    <>
      <div className="project-card__text">
        <div>
          <div className="project-card__top">
            <span className="project-card__icon">
              <ProjectIcon name={project.icon} />
            </span>
            <h3 className="project-card__title">{project.title}</h3>
          </div>
          <p className="project-card__tagline">{project.tagline}</p>
        </div>
        <p className="project-card__meta">
          <span>{project.category}</span>
          <span>·</span>
          <span>{project.context}</span>
        </p>
      </div>
      <SchemaWindow file={project.file} lines={project.snippet} />
    </>
  );

  return (
    <article
      className="project-card reveal"
      style={
        {
          "--tint": `var(--tint-${project.tint})`,
          "--delay": `${index * 60}ms`,
        } as CSSProperties
      }
    >
      {project.link ? (
        <a className="project-card__link" href={project.link} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        <div className="project-card__link">{content}</div>
      )}
      <p className="project-card__desc">{project.description}</p>
      <ul className="bullets project-card__bullets">
        {project.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="badges project-card__badges">
        {project.stack.map((item) => (
          <span key={item} className="badge">
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}
