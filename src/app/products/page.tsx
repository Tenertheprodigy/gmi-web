import { Catalogue } from "@/components/catalogue";
import { PageHero, ContactCTA } from "@/components/shared";
import { getVisibleProducts } from "@/config/products";
import { pageMetadata } from "@/lib/metadata";
export const dynamic = "force-dynamic";
export const metadata = pageMetadata(
  "Agricultural Products",
  "Explore agricultural product categories and discuss your sourcing specifications with GMI Agro Solutions Ltd. Product availability is confirmed per enquiry.",
  "/products",
);
export default function Products() {
  return (
    <>
      <PageHero
        eyebrow="The agricultural catalogue"
        title="Good trade starts at the source."
        description="Explore product categories and share your procurement requirements. Specifications, sourcing, packaging and availability are confirmed individually."
        image="/images/harvest.jpg"
      />
      <section className="section">
        <div className="container">
          <Catalogue products={getVisibleProducts()} />
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
