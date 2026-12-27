import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@content/site";
import {
  projects,
  moreWork,
  type Project,
  type MoreWork,
} from "@content/projects";
import { howIWork } from "@content/skills";
import { timeline } from "@content/timeline";
import { getAllPosts, formatDate } from "@/lib/blog";
import SectionHead from "@/components/SectionHead";
import ProjectIcon from "@/components/ProjectIcon";
import SchemaWindow from "@/components/SchemaWindow";

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow reveal">
            <span className="eyebrow__mark">{"//"}</span> backend · dados · arquitectura
          </p>
          <h1 className="t-display hero__title reveal">
            {site.heroLead} <em>{site.heroAccent}</em>.
          </h1>
          <p className="hero__lead reveal" style={{ "--delay": "80ms" } as CSSProperties}>
            {site.heroIntro} Construí a{" "}
            <Link href="https://github.com/AdolfoFigueiredo/2AM_Library" target="_blank" rel="noopener noreferrer">
              2AM
            </Link>
            , a{" "}
            <Link href="https://zenturyc.com" target="_blank" rel="noopener noreferrer">
              Zentury
            </Link>{" "}
            e a{" "}
            <Link href="https://github.com/AdolfoFigueiredo/github-activity" target="_blank" rel="noopener noreferrer">
              GitHub Activity CLI
            </Link>
            .
          </p>
          <div className="hero__rail reveal" aria-hidden="true" style={{ "--delay": "140ms" } as CSSProperties}>
            <span>domínio</span>
            <span className="hero__rail-arrow">→</span>
            <span>modelo</span>
            <span className="hero__rail-arrow">→</span>
            <span>api</span>
            <span className="hero__rail-arrow">→</span>
            <span>deploy</span>
          </div>
          <p className="hero__more reveal" style={{ "--delay": "180ms" } as CSSProperties}>
            <Link href="/sobre">Mais sobre mim ↗</Link>
          </p>
        </div>
      </section>

      <section className="section section--tight" id="projectos">
        <div className="container">
          <SectionHead title="Projectos" href="/trabalho" label="Ver todos" />
          <div className="product-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Mais trabalho" href="/trabalho" label="Tudo" />
          <ol className="work-list">
            {moreWork.map((item, index) => (
              <WorkRow key={item.id} item={item} index={index} />
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHead id="como-trabalho" title="Como trabalho" />
          <dl className="how-list">
            {howIWork.map((item, index) => (
              <div className="how-row reveal" key={item.title}>
                <dt>
                  <span className="how-row__idx">{String(index + 1).padStart(2, "0")}</span>
                  {item.title}
                </dt>
                <dd>{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" id="timeline">
        <div className="container">
          <SectionHead title="Timeline" href="/experiencia" label="Ver percurso" />
          <ol className="timeline">
            {timeline.map((entry, index) => (
              <li
                key={entry.id}
                className={`timeline-item reveal${index === 0 ? " timeline-item--latest" : ""}`}
                style={{ "--delay": `${index * 90}ms` } as CSSProperties}
              >
                <span className="timeline-item__dot" aria-hidden="true" />
                <article className="timeline-card">
                  <span className="timeline-card__num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <header className="timeline-card__head">
                    <div className="timeline-card__meta">
                      <span className="timeline-card__kind">
                        {entry.kind === "work" ? "Trabalho" : "Formação"}
                      </span>
                      <time className="timeline-card__date">{entry.period}</time>
                    </div>
                    <h3 className="timeline-card__title">{entry.title}</h3>
                    <p className="timeline-card__context">{entry.context}</p>
                  </header>
                  <p className="timeline-card__summary">{entry.summary}</p>
                  <div className="badges timeline-card__badges">
                    {entry.stack.slice(0, 4).map((item) => (
                      <span key={item} className="badge">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Escrita" href="/blog" label="Todos os artigos" />
          {posts.length === 0 ? (
            <p className="t-body">Ainda não há artigos publicados.</p>
          ) : (
            <ul className="writing-list">
              {posts.map((post) => (
                <li className="writing-row" key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="writing-row__link">
                    <span>
                      <span className="writing-row__title">{post.title}</span>
                      <span className="writing-row__desc">{post.description}</span>
                      <span className="writing-row__meta">
                        <time dateTime={post.date}>{formatDate(post.date)}</time>
                        <i aria-hidden="true" />
                        <span>{post.readingTime}</span>
                      </span>
                    </span>
                    <span className="writing-row__arrow" aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="contact-strip">
        <div className="container">
          <div className="contact-cta reveal">
            <span className="contact-cta__orb" aria-hidden="true" />
            <p className="contact-cta__eyebrow">
              <span className="contact-cta__status" aria-hidden="true" />
              Contacto · disponível para novos projectos
            </p>
            <h2 className="contact-cta__title">
              Tens um problema <em>complexo?</em>
              <br />
              Vamos pô-lo a funcionar.
            </h2>
            <p className="contact-cta__lead">
              Backend, dados, arquitectura ou aquele SQL que não deixa de doer — conta-me o
              desafio e respondo em 24 horas.
            </p>
            <div className="contact-cta__actions">
              <a className="contact-cta__button" href={`mailto:${site.email}`}>
                <span>Vamos conversar</span>
                <span className="contact-cta__button-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a className="contact-cta__mail" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function tintStyle(tint: Project["tint"] | MoreWork["tint"]): CSSProperties {
  return { "--tint": `var(--tint-${tint})` } as CSSProperties;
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
      style={{ ...tintStyle(project.tint), "--delay": `${index * 60}ms` } as CSSProperties}
    >
      {project.link ? (
        <a
          className="project-card__link"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      ) : (
        <Link className="project-card__link" href="/trabalho">
          {content}
        </Link>
      )}
      <p className="project-card__desc">{project.description}</p>
      <div className="badges project-card__badges">
        {project.stack.slice(0, 4).map((item) => (
          <span key={item} className="badge">
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

function WorkRow({ item, index }: { item: MoreWork; index: number }) {
  const href = item.link ?? "/trabalho";
  const external = href.startsWith("http");

  return (
    <li className="work-row reveal" style={tintStyle(item.tint)}>
      <a
        className="work-row__link"
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <span className="work-row__num">{String(index + 1).padStart(2, "0")}</span>
        <span className="work-row__title">{item.title}</span>
        <span className="work-row__meta">
          <span>{item.category}</span>
          <span>{item.context}</span>
        </span>
        <span className="work-row__arrow" aria-hidden="true">↗</span>
      </a>
      <span className="work-row__preview" aria-hidden="true">
        <ProjectIcon name={item.icon} />
        <span>{item.category}</span>
      </span>
    </li>
  );
}
