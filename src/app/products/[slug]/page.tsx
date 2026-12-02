import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getVisibleProducts } from "@/config/products";
import { pageMetadata } from "@/lib/metadata";
import { Eyebrow, ContactCTA } from "@/components/shared";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getVisibleProducts().find((p) => p.slug === slug);
  return product
    ? {
        ...pageMetadata(product.name, product.description, `/products/${slug}`),
        ...(!product.confirmed
          ? { robots: { index: false, follow: false } }
          : {}),
      }
    : { title: "Product not found" };
}
export default async function Product({ params }: Props) {
  const { slug } = await params;
  const p = getVisibleProducts().find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <>
      <section className="section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/products">Products</Link>
            <span>/</span>
            <span aria-current="page">{p.name}</span>
          </nav>
          <div className="product-detail">
            <div className="product-detail-image">
              <Image
                src={p.image}
                alt={p.alt}
                fill
                priority
                sizes="(max-width:600px) 100vw, 50vw"
              />
            </div>
            <div>
              <Eyebrow>{p.category}</Eyebrow>
              <h1>{p.name}</h1>
              {!p.confirmed && (
                <p className="review-notice">
                  Proposed example awaiting company confirmation. No stock,
                  supply capacity or availability is claimed.
                </p>
              )}
              <p>{p.description}</p>
              <h2>General specification requirements</h2>
              <p>
                Specifications are agreed for each enquiry. Please tell us
                about:
              </p>
              <ul className="spec-list">
                {p.specifications.map((s) => (
                  <li key={s}>
                    <Check size={15} />
                    {s}
                  </li>
                ))}
              </ul>
              <h2>Sourcing information</h2>
              <p>
                Origin, supplier suitability and documentation requirements are
                assessed before a commercial offer. No sourcing location or
                supplier is confirmed by this listing.
              </p>
              <h2>Packaging & availability</h2>
              <p>
                {p.packaging ||
                  "Packaging, available quantities, lead times and commercial terms are subject to confirmation. Please include your preferences in your enquiry."}
              </p>
              <Link
                className="button button-green"
                href={`/contact?product=${p.slug}&type=quote`}
              >
                Request a Quotation
              </Link>
            </div>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
