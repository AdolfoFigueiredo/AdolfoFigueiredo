import Link from "next/link";

export default function SectionHead({
  title,
  id,
  href,
  label,
}: {
  title: string;
  id?: string;
  href?: string;
  label?: string;
}) {
  return (
    <header className="section-head">
      <h2 className="section-head__title" id={id}>
        <span className="section-head__dot" aria-hidden="true" />
        {title}
      </h2>
      {href && label ? (
        <Link href={href} className="section-head__link">
          {label}
          <span aria-hidden="true">↗</span>
        </Link>
      ) : null}
    </header>
  );
}
