import Link from "next/link";
import { notFound } from "next/navigation";
import { legalPages } from "@/config/legal";
import { company } from "@/config/company";
import { PageHero } from "@/components/shared";
import { pageMetadata } from "@/lib/metadata";
type Props = { params: Promise<{ legal: string }> };
export function generateStaticParams() {
  return Object.keys(legalPages).map((legal) => ({ legal }));
}
export async function generateMetadata({ params }: Props) {
  const { legal } = await params;
  const p = legalPages[legal];
  return p
    ? pageMetadata(p.title, p.description, `/${legal}`)
    : { title: "Page not found" };
}
export default async function LegalPage({ params }: Props) {
  const { legal } = await params;
  const p = legalPages[legal];
  if (!p) notFound();
  return (
    <>
      <PageHero
        eyebrow="Corporate transparency"
        title={p.title}
        description={p.description}
      />
      <section className="section">
        <div className="container legal-layout">
          <nav className="legal-sidebar" aria-label="Corporate and legal pages">
            {Object.entries(legalPages).map(([slug, page]) => (
              <Link
                href={`/${slug}`}
                key={slug}
                aria-current={slug === legal ? "page" : undefined}
              >
                {page.title}
              </Link>
            ))}
            <Link href="/contact">Contact the company</Link>
          </nav>
          <article className="legal-body">
            {!company.review.legalContentApproved && (
              <div className="review-notice">
                Draft for company and legal review before public launch.
                Commitments described here are not claims of certification or
                fully implemented procedures.
              </div>
            )}
            {p.sections.map((s) => (
              <section key={s.title}>
                <h2>{s.title}</h2>
                {s.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {s.items && (
                  <ul>
                    {s.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
