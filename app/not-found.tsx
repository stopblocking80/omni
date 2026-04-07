import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell page-shell-subpage">
      <section className="subpage-hero site-shell not-found-shell">
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          Not found
        </div>
        <h1 className="subpage-title">The page you were looking for drifted off the map.</h1>
        <p className="hero-text">
          The route may have moved, or it may never have existed. Head back to
          the homepage or browse the sector directory instead.
        </p>
        <div className="hero-actions">
          <Link href="/" className="primary-link">
            Return home
          </Link>
          <Link href="/sectors" className="secondary-link">
            Browse sectors
          </Link>
        </div>
      </section>
    </main>
  );
}
