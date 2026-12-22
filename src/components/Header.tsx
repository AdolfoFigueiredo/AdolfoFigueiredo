"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@content/site";

const NAV = [
  { href: "/", label: "Início" },
  { href: "/trabalho", label: "Trabalho" },
  { href: "/blog", label: "Escrita" },
  { href: "/sobre", label: "Sobre" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="wordmark" aria-label={`${site.name} — início`}>
          <span className="wordmark__script">Adolfo</span>
          <span className="wordmark__suffix">Figueiredo</span>
        </Link>

        <nav className="header__nav" aria-label="Principal">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`header__link${pathname === item.href ? " is-active" : ""}`}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header__actions">
          <a href={`mailto:${site.email}`} className="header__hi">
            Diz olá <span aria-hidden="true">↗</span>
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="header__burger"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            <span className={menuOpen ? "burger is-open" : "burger"} />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav className="header__mobile" id="menu-mobile" aria-label="Principal (mobile)">
          <div className="container">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="header__mobile-link">
                {item.label}
              </Link>
            ))}
            <a href={`mailto:${site.email}`} className="header__mobile-link">
              Diz olá
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "dark" || current === "light") setTheme(current);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // armazenamento indisponível — tema mantém-se só nesta sessão
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-toggle"
      aria-label={theme === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro"}
    >
      {theme === "dark" ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
        </svg>
      )}
    </button>
  );
}
