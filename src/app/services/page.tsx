import Image from "next/image";
import Link from "next/link";
import { services } from "@/config/services";
import { PageHero, ContactCTA, Eyebrow } from "@/components/shared";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Our Services",
  "Agricultural exports, imports, commodity sourcing, distribution and logistics coordination from GMI Agro Solutions Ltd.",
  "/services",
);
export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Connected thinking. Coordinated trade."
        description="From the first sourcing enquiry to the final delivery arrangements, a considered approach to your agricultural business requirements."
        image="/images/containers.jpg"
      />
      <section className="section">
        <div className="container">
          {services.map((service) => (
            <article
              className="service-detail"
              key={service.slug}
              id={service.slug}
            >
              <div className="detail-image">
                <Image
                  src={service.image}
                  alt="Illustrative agricultural trade photography"
                  fill
                  sizes="(max-width:600px) 100vw, 50vw"
                />
              </div>
              <div>
                <Eyebrow>{service.short}</Eyebrow>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <p>{service.details}</p>
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="button button-green"
                >
                  Discuss Your Requirements
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
