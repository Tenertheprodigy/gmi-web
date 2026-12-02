import Link from "next/link";
import { Eyebrow } from "@/components/shared";
export default function NotFound() {
  return (
    <section className="error-page">
      <Eyebrow>Page not found · 404</Eyebrow>
      <h1>
        A different path
        <br />
        back to the roots.
      </h1>
      <p>
        This page may have moved, or the product has not been confirmed for
        publication.
      </p>
      <Link className="button button-green" href="/">
        Return Home
      </Link>
    </section>
  );
}
