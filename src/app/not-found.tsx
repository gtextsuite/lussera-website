import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <section className="notfound" aria-labelledby="nf-title">
      <div className="dimension__grid-bg" aria-hidden="true" />
      <div className="container notfound__inner">
        <p className="eyebrow">Error 404</p>
        <h1 id="nf-title" className="display h2">
          This address could not be found.
        </h1>
        <p className="lede">The page may have moved, or the link may be incomplete.</p>
        <Link className="btn btn--solid" href="/">
          Return home
        </Link>
      </div>
    </section>
  );
}
