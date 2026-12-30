import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { site } from "@content/site";
import ProjectIcon from "@/components/ProjectIcon";
import SchemaWindow from "@/components/SchemaWindow";
import "./brand.css";

export const metadata: Metadata = {
  title: "Branding & guia de estilo",
  description:
    "Sistema visual do portfólio de Adolfo Figueiredo: cores, tipografia, layout, componentes, movimento e voz.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

type ColorToken = {
  token: string;
  name: string;
  role: string;
  light: string;
  dark: string;
};

const colors: ColorToken[] = [
  {
    token: "--bg",
    name: "Papel",
    role: "Fundo global da página e do header.",
    light: "#f9f8f5",
    dark: "#131312",
  },
  {
    token: "--surface",
    name: "Superfície",
    role: "Cartões, painéis e janela de esquema.",
    light: "#ffffff",
    dark: "#1b1b1a",
  },
  {
    token: "--surface-muted",
    name: "Superfície suave",
    role: "Secções alternadas e blocos de apoio.",
    light: "#f1efe9",
    dark: "#1a1a19",
  },
  {
    token: "--fg",
    name: "Tinta",
    role: "Títulos, texto principal e botão primário.",
    light: "#1c1b19",
    dark: "#f2f0eb",
  },
  {
    token: "--muted",
    name: "Tinta secundária",
    role: "Corpo de texto, leads e navegação.",
    light: "#625e57",
    dark: "#a8a49c",
  },
  {
    token: "--faint",
    name: "Tinta terciária",
    role: "Índices, números e metadados.",
    light: "#8b857c",
    dark: "#7e7a73",
  },
  {
    token: "--line",
    name: "Linha",
    role: "Bordas de 1px e divisores.",
    light: "#e2dfd8",
    dark: "#2e2d2a",
  },
  {
    token: "--line-strong",
    name: "Linha forte",
    role: "Hover de bordas, sublinhados e botões.",
    light: "#cfcac1",
    dark: "#45433e",
  },
  {
    token: "--accent",
    name: "Acento",
    role: "Links, ênfase, estados activos e foco.",
    light: "#2f49d8",
    dark: "#8a9cff",
  },
  {
    token: "--accent-hover",
    name: "Acento hover",
    role: "Reserva para estados hover do acento.",
    light: "#2038bd",
    dark: "#a8b5ff",
  },
  {
    token: "--accent-soft",
    name: "Acento suave",
    role: "Selecção, pills e fundos ténues.",
    light: "#e9ebfd",
    dark: "#1e2340",
  },
];

const tints = [
  {
    token: "--tint-sand",
    name: "Areia",
    use: "2AM · cartões quentes",
    light: "#efeae0",
    dark: "#201e1a",
  },
  {
    token: "--tint-sage",
    name: "Salva",
    use: "Prumo · GitHub CLI",
    light: "#e3eadf",
    dark: "#1a1f1b",
  },
  {
    token: "--tint-sky",
    name: "Céu",
    use: "Reserva · superfícies frias",
    light: "#e2e8f0",
    dark: "#1a1d24",
  },
  {
    token: "--tint-blush",
    name: "Blush",
    use: "FLYONE · ITEL Editorial",
    light: "#f1e5df",
    dark: "#241c1a",
  },
];

const ctaColors = [
  { name: "Base", value: "#12131d", role: "Fundo do bloco de contacto" },
  { name: "Texto", value: "#f4f4f7", role: "Título e texto do CTA" },
  { name: "Itálico", value: "#aab8ff", role: "Ênfase em Newsreader" },
  { name: "Aurora 1", value: "#7c95ff", role: "Radial índigo" },
  { name: "Aurora 2", value: "#38c8ff", role: "Radial ciano" },
  { name: "Aurora 3", value: "#a855f7", role: "Radial violeta" },
  { name: "Botão · início", value: "#c3cdff", role: "Gradiente 135°" },
  { name: "Botão · fim", value: "#8fa4ff", role: "Gradiente 135°" },
  { name: "Tinta", value: "#101329", role: "Texto e seta do botão" },
  { name: "Online", value: "#7ce0a3", role: "Ponto de estado" },
];

const families = [
  {
    role: "Sans · interface e corpo",
    variable: "--font-sans",
    name: "Onest",
    source: "Google Fonts · variável",
    sample: "O domínio vem primeiro.",
    className: "sg-font__sample--sans",
  },
  {
    role: "Display · ênfase editorial",
    variable: "--font-display",
    name: "Newsreader",
    source: "Google Fonts · variável · itálico",
    sample: "domínio vem primeiro",
    className: "sg-font__sample--display",
  },
  {
    role: "Mono · labels, metas e código",
    variable: "--font-mono",
    name: "JetBrains Mono",
    source: "Google Fonts · variável",
    sample: "// backend · dados · arquitectura",
    className: "sg-font__sample--mono",
  },
  {
    role: "Assinatura · wordmark",
    variable: "--font-signature",
    name: "Ms Madi",
    source: "Google Fonts · 400",
    sample: "Adolfo",
    className: "sg-font__sample--signature",
  },
];

const typeScale = [
  {
    cls: ".t-display · .t-h1",
    spec: "clamp(2.25rem, 6vw, 3.5rem) · 1.04 · -0.04em · 500",
    text: "O domínio vem primeiro.",
    className: "t-display",
  },
  {
    cls: ".t-h2",
    spec: "clamp(1.75rem, 4vw, 2.25rem) · 1.12 · -0.03em · 500",
    text: "O que construí e porquê.",
    className: "t-h2",
  },
  {
    cls: ".t-h3",
    spec: "1.5rem · 1.2 · -0.025em · 500",
    text: "Do problema ao deploy.",
    className: "t-h3",
  },
  {
    cls: ".t-body",
    spec: "1.0625rem · 1.65 · muted",
    text: "Sistemas com ciclo completo: problema, modelo de dados, implementação e deploy.",
    className: "t-body",
  },
  {
    cls: ".t-label",
    spec: "JetBrains Mono · 11px · 0.12em · uppercase · 500",
    text: "// backend · dados · arquitectura",
    className: "t-label",
  },
  {
    cls: "meta · .sg-meta-demo",
    spec: "JetBrains Mono · 11px · 0.08em · uppercase",
    text: "02 · trabalho · 2026",
    className: "sg-meta-demo",
  },
];

const contrastRows = [
  {
    pair: "Tinta sobre papel",
    tokens: "--fg · --bg",
    light: "16.2 : 1",
    dark: "16.3 : 1",
    level: "AAA",
    warn: false,
  },
  {
    pair: "Texto secundário sobre papel",
    tokens: "--muted · --bg",
    light: "6.1 : 1",
    dark: "7.5 : 1",
    level: "AA",
    warn: false,
  },
  {
    pair: "Acento sobre papel",
    tokens: "--accent · --bg",
    light: "6.5 : 1",
    dark: "7.3 : 1",
    level: "AA",
    warn: false,
  },
  {
    pair: "Acento sobre acento suave",
    tokens: "--accent · --accent-soft",
    light: "5.8 : 1",
    dark: "6.1 : 1",
    level: "AA",
    warn: false,
  },
  {
    pair: "Tinta terciária sobre papel",
    tokens: "--faint · --bg",
    light: "3.4 : 1",
    dark: "4.4 : 1",
    level: "Só decorativo",
    warn: true,
  },
];

const metrics = [
  {
    value: "860px",
    label: "Container",
    desc: "Largura máxima da coluna de conteúdo.",
  },
  {
    value: "20 → 32px",
    label: "Gutter",
    desc: "Padding lateral; cresce a partir de 640px.",
  },
  {
    value: "64 → 88px",
    label: "Secção",
    desc: "Ritmo vertical entre blocos; 48 → 64px em secções tight.",
  },
  {
    value: "640px",
    label: "Breakpoint",
    desc: "Único corte do layout, mobile-first.",
  },
  {
    value: "60–62ch",
    label: "Leitura",
    desc: "Medida máxima de parágrafos e leads.",
  },
  {
    value: "16 → 20px",
    label: "Gap",
    desc: "Grelha de projectos e cartões empilhados.",
  },
  {
    value: "56 → 80px",
    label: "Page head",
    desc: "Respiro superior das páginas interiores.",
  },
  {
    value: "44px",
    label: "Toque",
    desc: "Altura mínima de botões e alvos interactivos.",
  },
];

const spacing = [4, 8, 12, 16, 20, 24, 32, 40, 44, 48, 64, 88];

const radii = [
  { label: "999px", value: "999px", use: "Pílulas" },
  { label: "28px", value: "28px", use: "Cartão · CTA" },
  { label: "18px", value: "18px", use: "Timeline" },
  { label: "12px", value: "12px", use: "Esquema" },
  { label: "5px", value: "5px", use: "Código" },
  { label: "2px", value: "2px", use: "Foco" },
];

const interactions = [
  {
    el: "Botões",
    gesture: "hover",
    effect: "Borda e texto em acento; o primário troca a tinta pelo acento.",
  },
  {
    el: "Setas ↗",
    gesture: "hover no link",
    effect: "translate(3px, -3px) com a curva padrão.",
  },
  {
    el: "Cartão de projecto",
    gesture: "hover",
    effect: "Eleva 3px, borda forte; a janela de esquema sobe 6px e mantém -1.5°.",
  },
  {
    el: "Linhas de lista",
    gesture: "hover · focus",
    effect: "Título desloca +8px; seta em acento e translate(3px, -3px).",
  },
  {
    el: "Timeline",
    gesture: "hover no cartão",
    effect: "Cartão +5px; barra de acento cresce; brilho radial aparece.",
  },
  {
    el: "CTA de contacto",
    gesture: "hover no botão",
    effect: "Eleva 2px, escala 1.02; seta roda 45°; brilho atravessa o botão.",
  },
];

const principles = [
  {
    title: "Papel antes de brilho",
    text: "Fundos quentes e tinta quase preta. A cor vive em detalhes; superfícies, linhas e tipografia fazem o resto.",
  },
  {
    title: "Um único acento",
    text: "O azul é reservado a acção, ênfase e estado activo. Nunca preenche grandes áreas nem compete com o conteúdo.",
  },
  {
    title: "Coluna estreita",
    text: "Conteúdo até 860px e medida de leitura de 60–62ch. O vazio faz parte do layout, não é sobra.",
  },
  {
    title: "Rigor editorial",
    text: "Quatro vozes tipográficas com papéis fixos: sans para ler, serif para sentir, mono para orientar e assinatura para assinar.",
  },
];

const doRules = [
  "Tema claro por omissão; escuro como preferência persistida.",
  "Um só itálico Newsreader por título, sempre em acento.",
  "Bordas de 1px, raios generosos e sombras raras.",
  "Sentence case em títulos, botões e labels.",
];

const dontRules = [
  "Dois acentos ou cores fora da paleta na mesma vista.",
  "Sombras pesadas, bordas grossas ou gradientes decorativos.",
  "Title Case, caixa alta em blocos longos ou emojis.",
  "Exclamações, superlativos e jargão de marketing.",
];

const typeRules = [
  {
    title: "Sentence case",
    text: "Títulos, botões e labels começam por maiúscula e continuam em minúsculas. Sem Title Case.",
  },
  {
    title: "Medida de leitura",
    text: "60–62ch no corpo e nos leads; 16–18ch em títulos de hero. text-wrap: balance nos títulos e pretty no corpo.",
  },
  {
    title: "Uma ênfase por título",
    text: "O itálico pertence ao Newsreader e aparece em acento, no máximo uma vez por título.",
  },
  {
    title: "Pesos",
    text: "500 é o peso base de títulos, botões e acções; 400 no corpo; 550/600 só em destaques.",
  },
  {
    title: "Labels em mono",
    text: "JetBrains Mono em caixa alta, 10–12px e tracking 0.08–0.12em: só metadados, nunca parágrafos.",
  },
  {
    title: "Assinatura",
    text: "Ms Madi existe apenas no wordmark — 38px no header, 32px no rodapé, rotação -3°.",
  },
];

const tones = [
  {
    title: "Directo",
    text: "Verbos de acção e frases curtas. A ideia vem na primeira linha.",
  },
  {
    title: "Técnico, sem ruído",
    text: "Termos exactos do domínio: entidades, relações, transacções, deploy.",
  },
  {
    title: "Humano",
    text: "Primeira pessoa e tom de conversa: «Diz olá», «Vamos conversar».",
  },
  {
    title: "Editorial",
    text: "Ritmo de revista: label → título → lead. Uma ideia por bloco.",
  },
];

const copyRows = [
  {
    avoid: "Soluções inovadoras de alto impacto para o teu negócio.",
    prefer: "Sistemas onde o domínio vem primeiro.",
  },
  {
    avoid: "Contacta-nos já e descobre como podemos transformar o teu futuro!",
    prefer: "Vamos conversar.",
  },
  {
    avoid: "Desenvolvedor full-stack apaixonado por tecnologia e inovação.",
    prefer:
      "Developer backend em Luanda. Trabalho na fronteira entre o modelo de dados e o sistema que o serve.",
  },
  {
    avoid: "Stack: React, Node, Prisma, Docker e muitas outras ferramentas.",
    prefer: "Domínio → modelo → API → deploy.",
  },
];

const checklist = [
  "Reutiliza container, section e page-head.",
  "Usa apenas tokens semânticos — zero hex soltos.",
  "Um só acento por vista e um itálico por título.",
  "Sentence case, medida ≤ 62ch e hierarquia h1 → h2 → h3.",
  "Hover e focus-visible em tudo o que é interactivo.",
  "Testa tema claro, escuro e 320px de largura.",
  "Confirma prefers-reduced-motion.",
  "Actualiza metadata, sitemap e RSS se a página for pública.",
];

function GuideHead({
  index,
  label,
  title,
  lead,
}: {
  index: string;
  label: string;
  title: string;
  lead: string;
}) {
  return (
    <header className="sg-head">
      <div className="sg-head__kicker">
        <span className="sg-head__num">{index}</span>
        <span className="sg-head__rule" aria-hidden="true" />
        <span className="t-label">{label}</span>
      </div>
      <h2 className="sg-head__title">{title}</h2>
      <p className="sg-head__lead">{lead}</p>
    </header>
  );
}

export default function BrandPage() {
  return (
    <article className="sg">
      {/* ---------- hero ---------- */}
      <section className="sg-hero">
        <div className="container">
          <p className="eyebrow reveal">
            <span className="eyebrow__mark">{"//"}</span> guia de marca · uso interno
          </p>
          <h1 className="t-display sg-hero__title reveal">
            Branding &amp; <em>guia de estilo</em>.
          </h1>
          <p className="sg-hero__lead reveal">
            Sistema visual do portfólio V3 — paleta, tipografia, layout, componentes,
            movimento e voz. A referência para manter cada página coerente com a marca.
          </p>

          <dl className="sg-hero__meta reveal">
            <div>
              <dt>Versão</dt>
              <dd>V3 · 2026</dd>
            </div>
            <div>
              <dt>Temas</dt>
              <dd>Claro &amp; escuro</dd>
            </div>
            <div>
              <dt>Tipografia</dt>
              <dd>4 famílias</dd>
            </div>
            <div>
              <dt>Acesso</dt>
              <dd>Privado · só por URL</dd>
            </div>
          </dl>

          <div className="sg-board reveal">
            <div className="sg-board__top">
              <span className="t-label">Marca</span>
              <span className="sg-board__file">brand-guide.md</span>
            </div>
            <div className="sg-board__body">
              <p className="wordmark sg-board__wordmark">
                <span className="wordmark__script">Adolfo</span>
                <span className="wordmark__suffix">Figueiredo</span>
              </p>
              <p className="sg-board__claim">
                O domínio vem <em>primeiro</em>.
              </p>
            </div>
            <div className="sg-board__strip" aria-hidden="true">
              {[
                "var(--bg)",
                "var(--surface-muted)",
                "var(--tint-sand)",
                "var(--tint-sage)",
                "var(--tint-sky)",
                "var(--tint-blush)",
                "var(--accent)",
              ].map((bg) => (
                <i key={bg} style={{ background: bg }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 01 fundamentos ---------- */}
      <section className="sg-section" id="sg-fundamentos">
        <div className="container">
          <GuideHead
            index="01"
            label="Fundamentos"
            title="Princípios da marca"
            lead="Quatro regras sustentam todas as decisões visuais. Quando houver dúvida, volta-se a estas: papel, um acento, coluna estreita e rigor editorial."
          />

          <div className="sg-principles">
            {principles.map((item, index) => (
              <div className="sg-principle" key={item.title}>
                <span className="sg-principle__num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="sg-principle__title">{item.title}</h3>
                <p className="sg-principle__text">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="sg-personality">
            <span className="t-label">Personalidade</span>
            <ul className="sg-tags">
              {["Directo", "Técnico sem ruído", "Humano", "Editorial", "Discreto"].map(
                (tag) => (
                  <li className="sg-tag" key={tag}>
                    {tag}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="sg-rules">
            <div className="sg-rule sg-rule--do">
              <h3 className="sg-rule__title">
                <span className="sg-rule__mark" aria-hidden="true">
                  +
                </span>
                Usar sempre
              </h3>
              <ul>
                {doRules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>
            <div className="sg-rule sg-rule--dont">
              <h3 className="sg-rule__title">
                <span className="sg-rule__mark" aria-hidden="true">
                  −
                </span>
                Evitar
              </h3>
              <ul>
                {dontRules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 02 cores ---------- */}
      <section className="sg-section" id="sg-cores">
        <div className="container">
          <GuideHead
            index="02"
            label="Cores"
            title="Uma paleta semântica, um só acento"
            lead="Todos os tokens vivem em src/app/globals.css. Os componentes usam o papel de cada cor, nunca o hex. Muda o tema no cabeçalho para ver os tokens ao vivo."
          />

          <p className="sg-note">
            <span className="sg-note__dot" aria-hidden="true" />
            <span>
              O tema claro é o padrão. O escuro aplica-se com{" "}
              <code>data-theme=&quot;dark&quot;</code> no <code>&lt;html&gt;</code> e persiste
              em <code>localStorage</code>; um script inline no <code>&lt;head&gt;</code>{" "}
              evita o flash de tema.
            </span>
          </p>

          <div className="sg-subhead">
            <h3>Paleta semântica</h3>
            <code>11 tokens · claro / escuro</code>
          </div>
          <div className="sg-swatches">
            {colors.map((color) => (
              <div className="sg-swatch" key={color.token}>
                <div
                  className="sg-swatch__chip"
                  style={{ background: `var(${color.token})` }}
                />
                <div className="sg-swatch__info">
                  <div className="sg-swatch__top">
                    <span className="sg-swatch__name">{color.name}</span>
                    <code className="sg-swatch__var">{color.token}</code>
                  </div>
                  <p className="sg-swatch__role">{color.role}</p>
                  <dl className="sg-swatch__values">
                    <div>
                      <dt>Claro</dt>
                      <dd>{color.light}</dd>
                    </div>
                    <div>
                      <dt>Escuro</dt>
                      <dd>{color.dark}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            ))}
          </div>

          <div className="sg-subhead">
            <h3>Tints de projecto</h3>
            <code>4 tokens · fundos de cartão e preview</code>
          </div>
          <div className="sg-tints">
            {tints.map((tint) => (
              <div
                className="sg-tint"
                key={tint.token}
                style={{ "--tint": `var(${tint.token})` } as CSSProperties}
              >
                <div>
                  <p className="sg-tint__name">{tint.name}</p>
                  <p className="sg-tint__use">{tint.use}</p>
                </div>
                <div className="sg-tint__values">
                  <span>
                    <span className="sg-tint__phase">claro</span>
                    {tint.light}
                  </span>
                  <span>
                    <span className="sg-tint__phase">escuro</span>
                    {tint.dark}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="sg-caption">
            Cada projecto em destaque recebe um tint através de{" "}
            <code>--tint</code>, aplicado no fundo do cartão e do preview das linhas de
            trabalho.
          </p>

          <div className="sg-subhead">
            <h3>Paleta do CTA de contacto</h3>
            <code>fixa · independente do tema</code>
          </div>
          <div className="sg-cta-palette">
            {ctaColors.map((color) => (
              <div className="sg-cta-color" key={color.name} title={color.role}>
                <span
                  className="sg-cta-color__chip"
                  style={{ background: color.value }}
                  aria-hidden="true"
                />
                <span className="sg-cta-color__text">
                  <span className="sg-cta-color__name">{color.name}</span>
                  <span className="sg-cta-color__hex">{color.value}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="sg-caption">
            O CTA é o único bloco que quebra a paleta de papel: base #12131d, aurora em
            três radiais animadas, grelha de 44px e botão em gradiente.
          </p>

          <div className="sg-subhead">
            <h3>Distribuição</h3>
            <code>regra 60 · 30 · 10</code>
          </div>
          <div className="sg-dist" aria-hidden="true">
            <span className="sg-dist__seg sg-dist__seg--bg">60%</span>
            <span className="sg-dist__seg sg-dist__seg--fg">30%</span>
            <span className="sg-dist__seg sg-dist__seg--accent">10%</span>
          </div>
          <div className="sg-dist__legend">
            <span>
              <i style={{ background: "var(--bg)" }} aria-hidden="true" />
              Papel e superfícies — 60%
            </span>
            <span>
              <i style={{ background: "var(--fg)" }} aria-hidden="true" />
              Tinta e texto — 30%
            </span>
            <span>
              <i style={{ background: "var(--accent)" }} aria-hidden="true" />
              Acento — 10%
            </span>
          </div>

          <div className="sg-subhead">
            <h3>Contraste</h3>
            <code>WCAG 2.1 · ratios calculados</code>
          </div>
          <div className="sg-contrast">
            <div className="sg-contrast__head" aria-hidden="true">
              <span>Par</span>
              <span>Claro</span>
              <span>Escuro</span>
              <span>Nível</span>
            </div>
            {contrastRows.map((row) => (
              <div className="sg-contrast__row" key={row.pair}>
                <div className="sg-contrast__pair">
                  <span>{row.pair}</span>
                  <code>{row.tokens}</code>
                </div>
                <span className="sg-contrast__ratio" data-label="Claro">
                  {row.light}
                </span>
                <span className="sg-contrast__ratio" data-label="Escuro">
                  {row.dark}
                </span>
                <span className={`sg-level${row.warn ? " sg-level--warn" : ""}`}>
                  {row.level}
                </span>
              </div>
            ))}
          </div>
          <p className="sg-caption">
            <code>--faint</code> nunca é usado em texto essencial: fica para índices,
            numeração e metadados discretos.
          </p>
        </div>
      </section>

      {/* ---------- 03 tipografia ---------- */}
      <section className="sg-section" id="sg-tipografia">
        <div className="container">
          <GuideHead
            index="03"
            label="Tipografia"
            title="Quatro vozes, papéis fixos"
            lead="Onest, Newsreader, JetBrains Mono e Ms Madi são carregadas via next/font/google em src/app/layout.tsx. Cada família tem uma função; nenhuma é decorativa por acidente."
          />

          <div className="sg-fonts">
            {families.map((family) => (
              <div className="sg-font" key={family.name}>
                <div className="sg-font__head">
                  <span className="t-label">{family.role}</span>
                  <code className="sg-font__var">{family.variable}</code>
                </div>
                <p className={`sg-font__sample ${family.className}`}>{family.sample}</p>
                <div className="sg-font__foot">
                  <span className="sg-font__name">{family.name}</span>
                  <span className="sg-font__source">{family.source}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="sg-subhead">
            <h3>Escala tipográfica</h3>
            <code>classes em globals.css</code>
          </div>
          <div className="sg-scale">
            {typeScale.map((item) => (
              <div className="sg-scale__row" key={item.cls}>
                <div className="sg-scale__meta">
                  <span className="sg-scale__class">{item.cls}</span>
                  <code className="sg-scale__spec">{item.spec}</code>
                </div>
                <p className={`${item.className} sg-scale__sample`}>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="sg-subhead">
            <h3>Regras de composição</h3>
            <code>revisão de copy</code>
          </div>
          <div className="sg-notes">
            {typeRules.map((rule) => (
              <div className="sg-note-item" key={rule.title}>
                <span className="sg-note-item__title">{rule.title}</span>
                <p className="sg-note-item__text">{rule.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 04 layout & forma ---------- */}
      <section className="sg-section" id="sg-layout">
        <div className="container">
          <GuideHead
            index="04"
            label="Layout & forma"
            title="Coluna estreita, ritmo generoso"
            lead="Mobile-first com um único breakpoint em 640px. A grelha é uma coluna de 860px; o ritmo vertical é amplo e as formas são suaves, mas contidas."
          />

          <div className="sg-metrics">
            {metrics.map((metric) => (
              <div className="sg-metric" key={metric.label}>
                <p className="sg-metric__value">{metric.value}</p>
                <p className="sg-metric__label">{metric.label}</p>
                <p className="sg-metric__desc">{metric.desc}</p>
              </div>
            ))}
          </div>

          <div className="sg-subhead">
            <h3>Ritmo</h3>
            <code>px · 4 a 88</code>
          </div>
          <div className="sg-space" aria-label="Escala de espaçamento em píxeis">
            {spacing.map((value) => (
              <div className="sg-space__item" key={value}>
                <span
                  className="sg-space__bar"
                  style={{ height: Math.max(4, Math.round(value * 0.55)) }}
                />
                <span className="sg-space__label">{value}</span>
              </div>
            ))}
          </div>
          <p className="sg-caption">
            Passos práticos usados em gaps, paddings e tamanhos de componentes.
          </p>

          <div className="sg-subhead">
            <h3>Raios</h3>
            <code>border-radius</code>
          </div>
          <div className="sg-radii">
            {radii.map((radius) => (
              <div className="sg-radius" key={radius.label}>
                <div
                  className="sg-radius__shape"
                  style={{ borderRadius: radius.value }}
                  aria-hidden="true"
                />
                <span className="sg-radius__value">{radius.label}</span>
                <span className="sg-radius__use">{radius.use}</span>
              </div>
            ))}
          </div>
          <p className="sg-caption">
            Também usados: 24px cartão de projecto (mobile), 22px timeline (desktop), 16px
            aside, 14px ícone, 8px skip link.
          </p>

          <div className="sg-subhead">
            <h3>Bordas &amp; profundidade</h3>
            <code>linha de 1px · sombra rara</code>
          </div>
          <div className="sg-grid-2">
            <div className="sg-panel">
              <h3 className="sg-panel__title">Bordas de 1px</h3>
              <p className="sg-panel__desc">
                <code>--line</code> em repouso e divisores; <code>--line-strong</code> em
                hover, botões e sublinhados.
              </p>
              <div className="sg-line-demo">
                <div>
                  <span>--line</span>
                  <i style={{ background: "var(--line)" }} aria-hidden="true" />
                </div>
                <div>
                  <span>--line-strong</span>
                  <i style={{ background: "var(--line-strong)" }} aria-hidden="true" />
                </div>
              </div>
            </div>
            <div className="sg-panel">
              <h3 className="sg-panel__title">Sombras raras</h3>
              <p className="sg-panel__desc">
                Só dois elementos elevam superfícies — o resto fica plano:
              </p>
              <dl className="sg-shadow-specs">
                <div>
                  <dt>Janela de esquema</dt>
                  <dd>0 12px 32px rgb(0 0 0 / 0.08)</dd>
                </div>
                <div>
                  <dt>CTA de contacto</dt>
                  <dd>0 40px 90px -52px rgba(47, 73, 216, 0.7)</dd>
                </div>
              </dl>
              <div className="sg-shadow-demo" aria-hidden="true">
                <span
                  className="sg-shadow-demo__chip"
                  style={{ boxShadow: "0 12px 32px rgb(0 0 0 / 0.08)" }}
                >
                  Esquema
                </span>
                <span
                  className="sg-shadow-demo__chip sg-shadow-demo__chip--cta"
                  style={{ boxShadow: "0 40px 90px -52px rgba(47, 73, 216, 0.7)" }}
                >
                  CTA
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 05 componentes ---------- */}
      <section className="sg-section" id="sg-componentes">
        <div className="container">
          <GuideHead
            index="05"
            label="Componentes"
            title="Poucos, reutilizáveis, reconhecíveis"
            lead="Os componentes vivem em src/app/components.css. Reutiliza-os antes de criar variantes: a consistência da marca depende disso."
          />

          <div className="sg-stack">
            <div className="sg-panel">
              <div className="sg-panel__head">
                <h3 className="sg-panel__title">Wordmark</h3>
                <code className="sg-panel__code">.wordmark</code>
              </div>
              <div className="sg-wordmark-stage">
                <p className="wordmark sg-wordmark-stage__mark">
                  <span className="wordmark__script">Adolfo</span>
                  <span className="wordmark__suffix">Figueiredo</span>
                </p>
              </div>
              <ul className="sg-specs">
                <li>
                  <span>Adolfo</span>
                  <p>Ms Madi · 38px (32px no rodapé) · acento · rotação -3°</p>
                </li>
                <li>
                  <span>Figueiredo</span>
                  <p>JetBrains Mono · 11px · tracking 0.06em · muted</p>
                </li>
                <li>
                  <span>Lockup</span>
                  <p>
                    Alinhamento pela base, gap de 7px. Nunca alterar cores, contorno ou
                    proporção.
                  </p>
                </li>
              </ul>
            </div>

            <div className="sg-grid-2">
              <div className="sg-panel">
                <div className="sg-panel__head">
                  <h3 className="sg-panel__title">Botões &amp; links</h3>
                  <code className="sg-panel__code">.btn · .link</code>
                </div>
                <div className="sg-demo-row">
                  <div className="sg-demo">
                    <button type="button" className="btn btn--primary">
                      Vamos conversar
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </button>
                    <code>.btn--primary</code>
                  </div>
                  <div className="sg-demo">
                    <button type="button" className="btn btn--ghost">
                      GitHub
                    </button>
                    <code>.btn--ghost</code>
                  </div>
                  <div className="sg-demo">
                    <button type="button" className="btn">
                      Sobre mim
                    </button>
                    <code>.btn</code>
                  </div>
                </div>
                <div className="sg-panel__divider" />
                <div className="sg-demo-row">
                  <div className="sg-demo">
                    <a className="link" href="#sg-componentes">
                      Ler o artigo
                    </a>
                    <code>.link</code>
                  </div>
                  <div className="sg-demo">
                    <a className="link-arrow" href="#sg-componentes">
                      <span>Ver todos os projectos</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <code>.link-arrow</code>
                  </div>
                </div>
                <p className="sg-caption">
                  Pílulas com 44px de altura mínima. Hover muda borda e texto para acento;
                  as setas movem-se 3px na diagonal.
                </p>
              </div>

              <div className="sg-panel">
                <div className="sg-panel__head">
                  <h3 className="sg-panel__title">Labels, eyebrows &amp; badges</h3>
                  <code className="sg-panel__code">.eyebrow · .badge</code>
                </div>
                <div className="sg-demo-stack">
                  <p className="eyebrow">
                    <span className="eyebrow__mark">{"//"}</span> backend · dados · arquitectura
                  </p>
                  <span className="t-label">Sobre mim</span>
                  <div className="badges">
                    {["TypeScript", "Next.js", "PostgreSQL", "Docker"].map((item) => (
                      <span className="badge" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="section-head">
                    <p className="section-head__title">
                      <span className="section-head__dot" aria-hidden="true" />
                      Projectos
                    </p>
                    <span className="section-head__link">
                      Ver todos <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                  <ul className="bullets">
                    <li>Domínio antes da stack.</li>
                    <li>SQL como ferramenta de primeira classe.</li>
                    <li>Clareza como requisito de engenharia.</li>
                  </ul>
                </div>
                <p className="sg-caption">
                  Mono em caixa alta para labels e badges; bullets com ponto de acento de
                  5px; section head com ponto de 6px e seta que reage ao hover.
                </p>
              </div>
            </div>

            <div className="sg-panel">
              <div className="sg-panel__head">
                <h3 className="sg-panel__title">Cartão de projecto + janela de esquema</h3>
                <code className="sg-panel__code">.project-card · .schema</code>
              </div>
              <p className="sg-panel__desc">
                A assinatura visual da V3: sem screenshots, o código é a imagem. O cartão usa
                um tint de fundo e raio 28px; em hover eleva 3px, a borda fortalece e a
                janela sobe 6px mantendo a inclinação de -1.5°.
              </p>
              <div className="sg-project-stage">
                <article
                  className="project-card sg-project-demo"
                  style={{ "--tint": "var(--tint-sand)" } as CSSProperties}
                >
                  <div className="project-card__link">
                    <div className="project-card__text">
                      <div>
                        <div className="project-card__top">
                          <span className="project-card__icon">
                            <ProjectIcon name="database" />
                          </span>
                          <p className="project-card__title">2AM</p>
                        </div>
                        <p className="project-card__tagline">
                          Uma livraria, uma única fonte de verdade.
                        </p>
                      </div>
                      <p className="project-card__meta">
                        <span>Livraria</span>
                        <span>·</span>
                        <span>Projecto académico</span>
                      </p>
                    </div>
                    <SchemaWindow
                      file="sp_ProcessSale.sql"
                      lines={[
                        "CREATE PROCEDURE sp_ProcessSale",
                        "  START TRANSACTION;",
                        "  valida stock de cada linha",
                        "  INSERT venda, itens, pagamento",
                        "  UPDATE inventário;",
                        "  COMMIT;",
                      ]}
                    />
                  </div>
                </article>
              </div>
            </div>

            <div className="sg-panel">
              <div className="sg-panel__head">
                <h3 className="sg-panel__title">Timeline</h3>
                <code className="sg-panel__code">.timeline · .timeline-card</code>
              </div>
              <p className="sg-panel__desc">
                Linha de 1px com progresso ligado ao scroll, pontos de 13–15px e cartões que
                ganham barra de acento e brilho radial em hover.
              </p>
              <ol className="timeline sg-timeline-demo">
                <li className="timeline-item timeline-item--latest is-visible">
                  <span className="timeline-item__dot" aria-hidden="true" />
                  <article className="timeline-card">
                    <span className="timeline-card__num" aria-hidden="true">
                      01
                    </span>
                    <header className="timeline-card__head">
                      <div className="timeline-card__meta">
                        <span className="timeline-card__kind">Trabalho</span>
                        <span className="timeline-card__date">
                          Início de 2024 — Presente
                        </span>
                      </div>
                      <p className="timeline-card__title">
                        Co-founder &amp; Head of Infrastructure
                      </p>
                      <p className="timeline-card__context">Zentury Corporation</p>
                    </header>
                    <p className="timeline-card__summary">
                      Defini a stack e a arquitectura do produto, com backend e dados no
                      centro.
                    </p>
                    <div className="badges timeline-card__badges">
                      {["Docker", "CI/CD", "PostgreSQL"].map((item) => (
                        <span className="badge" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                </li>
              </ol>
            </div>

            <div className="sg-panel">
              <div className="sg-panel__head">
                <h3 className="sg-panel__title">CTA de contacto</h3>
                <code className="sg-panel__code">.contact-cta</code>
              </div>
              <p className="sg-panel__desc">
                O único bloco que quebra a paleta de papel: fundo fixo, aurora animada em
                três radiais, grelha de 44px, orbe e botão em gradiente. É a assinatura de
                conversão do portfólio.
              </p>
              <div className="contact-cta sg-cta-demo">
                <span className="contact-cta__orb" aria-hidden="true" />
                <p className="contact-cta__eyebrow">
                  <span className="contact-cta__status" aria-hidden="true" />
                  Contacto · disponível para novos projectos
                </p>
                <p className="contact-cta__title">
                  Tens um problema <em>complexo?</em>
                  <br />
                  Vamos pô-lo a funcionar.
                </p>
                <p className="contact-cta__lead">
                  Backend, dados, arquitectura ou aquele SQL que não deixa de doer — conta-me
                  o desafio e respondo em 24 horas.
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
          </div>
        </div>
      </section>

      {/* ---------- 06 movimento ---------- */}
      <section className="sg-section" id="sg-movimento">
        <div className="container">
          <GuideHead
            index="06"
            label="Movimento"
            title="Curto, direccional, discreto"
            lead="O movimento confirma a acção em vez de chamar atenção para si. Uma única curva de easing serve quase todo o site e tudo respeita prefers-reduced-motion."
          />

          <div className="sg-grid-2">
            <div className="sg-panel">
              <div className="sg-panel__head">
                <h3 className="sg-panel__title">Curva de easing</h3>
                <code className="sg-panel__code">padrão</code>
              </div>
              <div className="sg-curve">
                <svg
                  viewBox="0 0 180 100"
                  role="img"
                  aria-label="Curva de easing cubic-bezier(0.2, 0.8, 0.2, 1): sobe rápido e assenta suavemente."
                >
                  <g stroke="var(--line)" strokeWidth="1">
                    <line x1="10" y1="10" x2="10" y2="90" />
                    <line x1="10" y1="90" x2="170" y2="90" />
                    <line x1="50" y1="10" x2="50" y2="90" />
                    <line x1="90" y1="10" x2="90" y2="90" />
                    <line x1="130" y1="10" x2="130" y2="90" />
                    <line x1="10" y1="30" x2="170" y2="30" />
                    <line x1="10" y1="50" x2="170" y2="50" />
                    <line x1="10" y1="70" x2="170" y2="70" />
                  </g>
                  <g
                    stroke="var(--line-strong)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  >
                    <line x1="10" y1="90" x2="42" y2="26" />
                    <line x1="170" y1="10" x2="42" y2="10" />
                  </g>
                  <path
                    d="M10 90 C42 26 42 10 170 10"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="10" cy="90" r="3" fill="var(--accent)" />
                  <circle cx="170" cy="10" r="3" fill="var(--accent)" />
                </svg>
                <div className="sg-curve__axis" aria-hidden="true">
                  <span>tempo →</span>
                  <span>progresso ↑</span>
                </div>
              </div>
              <p className="sg-curve__label">cubic-bezier(0.2, 0.8, 0.2, 1)</p>
              <p className="sg-caption">
                Saída rápida e chegada suave. Usada em setas, cartões, timeline, reveals e
                hovers.
              </p>
            </div>

            <div className="sg-panel">
              <div className="sg-panel__head">
                <h3 className="sg-panel__title">Durações</h3>
                <code className="sg-panel__code">ms</code>
              </div>
              <dl className="sg-durations">
                <div>
                  <dt>200ms</dt>
                  <dd>Micro — cor, borda, opacidade</dd>
                </div>
                <div>
                  <dt>300–450ms</dt>
                  <dd>Hover — setas, cartões, timeline</dd>
                </div>
                <div>
                  <dt>500–700ms</dt>
                  <dd>Entrada — reveal, focus pull, esquema</dd>
                </div>
                <div>
                  <dt>11–14s</dt>
                  <dd>Ambiente — aurora e orbe do CTA em loop</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="sg-subhead">
            <h3>Padrões de interacção</h3>
            <code>hover · focus</code>
          </div>
          <div className="sg-flow">
            <div className="sg-flow__head" aria-hidden="true">
              <span>Elemento</span>
              <span>Gesto</span>
              <span>Efeito</span>
            </div>
            {interactions.map((item) => (
              <div className="sg-flow__row" key={item.el}>
                <span className="sg-flow__el">{item.el}</span>
                <span className="sg-flow__gesture">{item.gesture}</span>
                <span className="sg-flow__effect">{item.effect}</span>
              </div>
            ))}
          </div>

          <div className="sg-grid-2" style={{ marginTop: 14 }}>
            <div className="sg-panel">
              <h3 className="sg-panel__title">Reveal ao scroll</h3>
              <p className="sg-panel__desc" style={{ marginTop: 8 }}>
                <code>.reveal</code> + <code>RevealProvider</code> (IntersectionObserver,
                threshold 0.1, rootMargin -40px). Opacidade 0→1 e translateY(10px)→0, com
                atrasos escalonados de 60ms em cartões e 90ms na timeline.
              </p>
            </div>
            <div className="sg-panel">
              <h3 className="sg-panel__title">Acessibilidade</h3>
              <ul className="bullets" style={{ marginTop: 12 }}>
                <li>Foco visível: contorno de 2px em acento, offset 3px e raio 2px.</li>
                <li>
                  <code>prefers-reduced-motion</code>: transições e animações desligadas,
                  reveal imediato e scroll automático.
                </li>
                <li>Botões com 44px mínimos e ícones decorativos com aria-hidden.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 07 voz & tom ---------- */}
      <section className="sg-section" id="sg-voz">
        <div className="container">
          <GuideHead
            index="07"
            label="Voz & tom"
            title="Claro como o código que escreve"
            lead="A marca fala português europeu, na primeira pessoa, com a mesma clareza que aplica ao código. Frases curtas, termos exactos e zero ruído de marketing."
          />

          <div className="sg-principles">
            {tones.map((tone) => (
              <div className="sg-principle" key={tone.title}>
                <h3 className="sg-principle__title" style={{ marginTop: 0 }}>
                  {tone.title}
                </h3>
                <p className="sg-principle__text">{tone.text}</p>
              </div>
            ))}
          </div>

          <div className="sg-subhead">
            <h3>Antes &amp; depois</h3>
            <code>exemplos de copy</code>
          </div>
          <div className="sg-copy">
            <div className="sg-copy__head" aria-hidden="true">
              <span>Evitar</span>
              <span>Preferir</span>
            </div>
            {copyRows.map((row) => (
              <div className="sg-copy__row" key={row.avoid}>
                <p>{row.avoid}</p>
                <p>{row.prefer}</p>
              </div>
            ))}
          </div>

          <div className="sg-subhead">
            <h3>Microcopy</h3>
            <code>convenções</code>
          </div>
          <div className="sg-panel">
            <ul className="bullets">
              <li>Português europeu (pt-PT): projecto, arquitectura, contacto, equipa.</li>
              <li>Sem emojis, sem pontos de exclamação e sem superlativos.</li>
              <li>Voz activa e primeira pessoa: «Construí», «Modelei», «Aplico».</li>
              <li>
                Prefixos e setas: <code>{"//"}</code> para metadados, <code>→</code> para
                sequência e <code>↗</code> para externo.
              </li>
              <li>
                CTAs começam por verbo: «Vamos conversar», «Ver todos», «Diz olá», «Ler o
                artigo».
              </li>
              <li>Números e datas em português: «2023 — Presente», «18 tabelas, 5 views».</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- 08 implementação ---------- */}
      <section className="sg-section" id="sg-implementacao">
        <div className="container">
          <GuideHead
            index="08"
            label="Implementação"
            title="Tokens, ficheiros e checklist"
            lead="Tudo o que é preciso para criar uma página nova sem sair do sistema. Os tokens são a fonte de verdade; os componentes são a biblioteca."
          />

          <div className="sg-impl-grid">
            <pre
              className="sg-code"
              tabIndex={0}
              aria-label="Excerto dos tokens principais em globals.css"
            >
              <code>
                <span className="sg-code__sel">:root</span> {"{\n"}
                {"  "}
                <span className="sg-code__key">--bg</span>:{" "}
                <span className="sg-code__val">#f9f8f5</span>;{"\n"}
                {"  "}
                <span className="sg-code__key">--surface</span>:{" "}
                <span className="sg-code__val">#ffffff</span>;{"\n"}
                {"  "}
                <span className="sg-code__key">--fg</span>:{" "}
                <span className="sg-code__val">#1c1b19</span>;{"\n"}
                {"  "}
                <span className="sg-code__key">--muted</span>:{" "}
                <span className="sg-code__val">#625e57</span>;{"\n"}
                {"  "}
                <span className="sg-code__key">--line</span>:{" "}
                <span className="sg-code__val">#e2dfd8</span>;{"\n"}
                {"  "}
                <span className="sg-code__key">--accent</span>:{" "}
                <span className="sg-code__val">#2f49d8</span>;{"\n"}
                {"  "}
                <span className="sg-code__key">--font-sans</span>:{" "}
                <span className="sg-code__val">
                  var(--font-onest), ui-sans-serif, system-ui, sans-serif
                </span>
                ;{"\n"}
                {"  "}
                <span className="sg-code__key">--font-display</span>:{" "}
                <span className="sg-code__val">
                  var(--font-newsreader), Georgia, serif
                </span>
                ;{"\n"}
                {"  "}
                <span className="sg-code__key">--font-mono</span>:{" "}
                <span className="sg-code__val">
                  var(--font-jetbrains), ui-monospace, monospace
                </span>
                ;{"\n"}
                {"  "}
                <span className="sg-code__key">--font-signature</span>:{" "}
                <span className="sg-code__val">
                  var(--font-ms-madi), &quot;Brush Script MT&quot;, cursive
                </span>
                ;{"\n"}
                {"}\n"}
                <span className="sg-code__comment">
                  {"/* [data-theme=\"dark\"] redefine os mesmos tokens */"}
                </span>
              </code>
            </pre>

            <div className="sg-panel">
              <div className="sg-panel__head">
                <h3 className="sg-panel__title">Ficheiros</h3>
                <code className="sg-panel__code">onde vive cada coisa</code>
              </div>
              <ul className="sg-files">
                <li>
                  <code>src/app/globals.css</code>
                  <span>Tokens, reset, tipografia base, foco e reveal.</span>
                </li>
                <li>
                  <code>src/app/components.css</code>
                  <span>Header, hero, cartões, timeline, CTA, rodapé e blog.</span>
                </li>
                <li>
                  <code>src/app/layout.tsx</code>
                  <span>next/font, metadata, tema sem flash e schema.</span>
                </li>
                <li>
                  <code>content/site.ts</code>
                  <span>Identidade, links e descrição.</span>
                </li>
              </ul>
              <div className="sg-theme-note">
                <h3 className="sg-panel__title">Tema</h3>
                <p className="sg-panel__desc">
                  <code>data-theme</code> em <code>&lt;html&gt;</code>, claro por omissão.
                  A preferência persiste em <code>localStorage.theme</code> e o script
                  inline no <code>&lt;head&gt;</code> aplica-a antes da pintura.
                </p>
              </div>
            </div>
          </div>

          <div className="sg-subhead">
            <h3>Checklist de nova página</h3>
            <code>revisão antes de publicar</code>
          </div>
          <ul className="sg-checklist">
            {checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="sg-private">
            <span className="sg-private__dot" aria-hidden="true" />
            <p>
              <strong>Página privada.</strong> Não está ligada na navegação, não entra no
              sitemap nem no RSS e responde com <code>noindex, nofollow</code>. O acesso é
              apenas por <code>/brand</code>.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
