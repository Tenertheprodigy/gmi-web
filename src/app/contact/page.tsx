import { Mail, MapPin, Phone, Building2 } from "lucide-react";
import { company } from "@/config/company";
import { getVisibleProducts } from "@/config/products";
import { ContactForm } from "@/components/contact-form";
import { PageHero, Eyebrow } from "@/components/shared";
import { pageMetadata } from "@/lib/metadata";
export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  "Contact & Business Enquiries",
  "Contact GMI Agro Solutions Ltd about agricultural imports, exports, commodity procurement, supplier partnerships and distribution.",
  "/contact",
);
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const products = getVisibleProducts();
  const initialProduct =
    products.find((p) => p.slug === query.product)?.name || "";
  const types: Record<string, string> = {
    exports: "Agricultural exports",
    imports: "Agricultural imports",
    sourcing: "Commodity procurement",
    distribution: "Distribution partnership",
  };
  const initialType =
    typeof query.service === "string" && types[query.service]
      ? types[query.service]
      : query.type === "partner"
        ? "Supplier partnership"
        : query.type === "quote" || initialProduct
          ? "Commodity procurement"
          : "General business enquiry";
  return (
    <>
      <PageHero
        eyebrow="Contact & business enquiries"
        title="Let’s grow across borders."
        description="A sourcing requirement, a supply opportunity or the beginning of a partnership. Tell us what you have in mind."
      />
      <section className="section">
        <div className="container contact-layout">
          <aside className="contact-aside">
            <Eyebrow>Start a conversation</Eyebrow>
            <h2>
              Good relationships
              <br />
              begin here.
            </h2>
            <p>
              We welcome enquiries from agricultural producers, suppliers,
              international buyers and distribution partners.
            </p>
            <p>
              Share your requirements and the commercial context. Products,
              availability and terms are assessed individually.
            </p>
            <div className="contact-info">
              <div>
                <Building2 />
                <p>
                  {company.name}
                  <small>{company.registration}</small>
                </p>
              </div>
              <div>
                <MapPin />
                <p>
                  {company.address || company.country}
                  <small>
                    {company.address
                      ? "Company address"
                      : "Country of incorporation"}
                  </small>
                </p>
              </div>
              {company.email && (
                <div>
                  <Mail />
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </div>
              )}
              {company.phone && (
                <div>
                  <Phone />
                  <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>
                    {company.phone}
                  </a>
                </div>
              )}
            </div>
          </aside>
          <ContactForm
            initialProduct={initialProduct}
            initialType={initialType}
            productOptions={products.map(({ slug, name }) => ({ slug, name }))}
          />
        </div>
      </section>
    </>
  );
}
