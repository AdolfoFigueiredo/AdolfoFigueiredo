# Adolfo Figueiredo

**Backend Developer · Systems Architecture · Database Design**
Luanda, Angola · [adolfofigueiredo.me](https://adolfofigueiredo.me)

[GitHub](https://github.com/AdolfoFigueiredo) · [LinkedIn](https://www.linkedin.com/in/adolfofigueiredo28/) · [adolfo.figueiredo28@outlook.com](mailto:adolfo.figueiredo28@outlook.com)

---

## Professional Summary

Backend developer and systems architect focused on the boundary between the
data model and the system that serves it. I design relational schemas first,
then choose the stack that fits the domain — not the other way around.

Co-founder and Head of Infrastructure at Zentury Corporation, where I defined
the product's stack and architecture and built its technical core: API,
database and deployment. Currently completing a technical degree in IT at ITEL
(2023–2027).

I work end-to-end: problem framing → data modelling → API → deploy. I am
comfortable owning the full cycle and documenting the decisions along the way.

## Engineering Approach

- **Domain before technology.** Business rules are translated into entities and
  relationships before any framework is chosen.
- **Each responsibility lives where it belongs.** ORMs for CRUD and typed
  relations; SQL and stored procedures for atomicity; views for reporting.
- **SQL as a first-class tool.** Views, stored procedures and composite indexes
  are part of the design, not workarounds.
- **Clarity as an engineering requirement.** The same discipline applied to
  technical writing and editorial work.

## Core Competencies

| Area | Technologies |
| --- | --- |
| Languages | TypeScript, SQL, Java, Python, C |
| Backend | Node.js, Express, NestJS, Spring Boot, FastAPI |
| Frontend | Next.js, React, Tailwind CSS, HTML, CSS |
| Data | PostgreSQL, MySQL/MariaDB, Prisma, relational modelling, views, stored procedures, transactions |
| Infrastructure | Docker, GitHub Actions, CI/CD, Linux, Git |
| Practices | REST APIs, JWT authentication, bcrypt, Zod validation, multi-stage container builds |

**Working knowledge (self-directed study):** Kubernetes, AWS, Terraform,
Kafka, RabbitMQ, Redis, MongoDB, GraphQL, gRPC, observability, TDD.

## Experience

### Co-founder & Head of Infrastructure — Zentury Corporation
*2024 — Present*

- Defined the product's stack and architecture, with backend and data at the centre.
- Built the technical core of the product: API, database and deployment.
- Own infrastructure concerns: Docker, CI/CD and GitHub-based workflows.

### Graphic & Textual Editor — ITEL Editorial
*2025 — Present*

- Editorial production with technical and visual rigour.
- Applies the same editorial discipline to documenting technical decisions.
- Tools: Markdown, Figma, Google Docs, Google Drive.

## Selected Projects

### 2AM — Integrated Bookstore Management System
*Academic project · [Repository](https://github.com/AdolfoFigueiredo/2AM_Library)*

Omnichannel bookstore system that unifies online sales and internal management
over a single source of data — the customer sees the same stock the manager sees.

- 18 tables, 5 views and 2 stored procedures; 9 CRUD modules.
- Prisma for typed CRUD and relations; `sp_ProcessSale` handles stock
  validation, sale/payment insertion and inventory decrement in one transaction.
- SQL views for reporting and metrics; Zod for input validation.
- Stack: TypeScript, Express, Prisma, MySQL, Zod, Docker.

### Prumo — Internship Management Platform
*Full project cycle: problem → modelling → implementation → deploy*

- Modelled the PostgreSQL schema (21 entities) as part of a team.
- Backend with NestJS + Prisma; frontend with Next.js + React + Tailwind.
- Self-hosted deployment with Docker and CI/CD.
- Stack: TypeScript, NestJS, Prisma, PostgreSQL, Next.js, React, Docker.

### GitHub Activity CLI
*[Repository](https://github.com/AdolfoFigueiredo/github-activity)*

Java command-line tool that displays a GitHub user's activity directly in the
terminal.

## Education

**Técnico em Informática — ITEL** · 2023 — 2027 (in progress)
Fundamentals of computing, networks, operating systems, programming, software
development and data modelling.

**Continuous study** — software architecture, performance engineering and
infrastructure.

## Languages

- Portuguese — Native
- English — Fluent

## Technical Writing

- **“Onde um ORM atrapalha”** (Where an ORM gets in the way) — why Prisma fits
  CRUD but transactional sale logic belongs in SQL. Published on the portfolio
  blog.

## Availability

Open to backend development and systems architecture opportunities.

---

*Profile compiled from `content/` (site, timeline, projects, skills), the
portfolio README and the legacy v1 site. Skill levels distinguish technologies
used in delivered projects from those under self-directed study.*
