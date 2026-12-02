import Image from "next/image";
import Link from "next/link";
import { Sprout, Ship, Wheat, Truck, Check, Globe2 } from "lucide-react";
import { company, principles } from "@/config/company";
import { services } from "@/config/services";
import { getVisibleProducts } from "@/config/products";
import { Eyebrow, ContactCTA } from "@/components/shared";
import { Reveal, HeroPhoto } from "@/components/motion";
import { TradeMap } from "@/components/trade-map";
import { ProductCard } from "@/components/catalogue";
export const dynamic = "force-dynamic";
const icons = [Sprout, Ship, Wheat, Truck];
export default function Home() {
  const products = getVisibleProducts().slice(0, 4);
  return (
    <>
      <section className="hero">
        <HeroPhoto>
          <Image
            src="/images/hero.jpg"
            alt="Cultivated fields beneath a golden countryside sunset; illustrative agricultural landscape"
            fill
            priority
            sizes="100vw"
            quality={85}
          />
        </HeroPhoto>
        <div className="hero-overlay" />
        <div className="container hero-content">
          <Reveal>
            <Eyebrow light>Rooted in Nigeria. Reaching the world.</Eyebrow>
            <h1>
              Connecting agriculture
              <br /> to <em>global markets.</em>
            </h1>
            <p>{company.description}</p>
            <div className="hero-actions">
              <Link className="button button-cream" href="/services">
                Explore Our Services
              </Link>
              <Link
                className="button button-outline-light"
                href="/contact?type=partner"
              >
                Become a Trading Partner
              </Link>
            </div>
          </Reveal>
          <div className="hero-bottom">
            <span>Agricultural sourcing · Import · Export · Distribution</span>
            <span className="hero-origin">
              <Globe2 size={16} /> Nigeria & beyond
            </span>
          </div>
        </div>
      </section>
      <div className="principle-strip">
        <div className="container">
          <span>
            <Sprout />
            Responsible sourcing
          </span>
          <span>
            <Wheat />
            Quality-focused procurement
          </span>
          <span>
            <Ship />
            International trade coordination
          </span>
        </div>
      </div>
      <section className="section about-preview">
        <div className="container split-layout">
          <Reveal className="about-photo">
            <Image
              src="/images/harvest.jpg"
              alt="Sunlit agricultural crops growing in a cultivated field"
              fill
              sizes="(max-width: 800px) 100vw, 45vw"
            />
            <div className="photo-caption">
              <Sprout size={28} />
              <span>
                Local roots.
                <br />
                <strong>Global perspective.</strong>
              </span>
            </div>
          </Reveal>
          <Reveal className="about-copy">
            <Eyebrow>Welcome to GMI Agro Solutions Ltd</Eyebrow>
            <h2>
              Grounded in agriculture.
              <br />
              <em>Growing through connection.</em>
            </h2>
            <p>
              Good trade begins with understanding the land, the product and the
              people behind it.
            </p>
            <p>
              GMI Agro Solutions Ltd is a Nigerian agricultural trading company
              established to facilitate the sourcing, procurement and movement
              of agricultural products between domestic and international
              markets.
            </p>
            <p>
              Our purpose is straightforward: bring producers, suppliers and
              businesses together through responsible sourcing, clear
              communication and carefully coordinated trade.
            </p>
            <Link className="text-link" href="/about">
              Get to know our company
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="section services-section">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <Eyebrow>What we do</Eyebrow>
              <h2>
                From the source.
                <br />
                <em>Through every step.</em>
              </h2>
            </div>
            <div>
              <p>
                Connecting the pieces of agricultural trade, with your business
                requirements at the centre.
              </p>
              <Link className="text-link" href="/services">
                Explore all services
              </Link>
            </div>
          </Reveal>
          <div className="service-grid">
            {services.map((service, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={service.slug} delay={i * 0.06}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="service-card"
                  >
                    <div className="service-photo">
                      <Image
                        src={service.image}
                        alt=""
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw"
                      />
                      <span className="service-icon">
                        <Icon size={23} />
                      </span>
                    </div>
                    <div className="service-body">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      <span className="text-link">Discover the service</span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <Eyebrow>Agricultural commodities</Eyebrow>
              <h2>
                Nature’s potential.
                <br />
                <em>Commercial possibilities.</em>
              </h2>
            </div>
            <div>
              <p>
                From field crops to agricultural ingredients, start with the
                product your business needs.
              </p>
              <Link className="text-link" href="/products">
                Explore the catalogue
              </Link>
            </div>
          </Reveal>
          {products.length ? (
            <>
              <p className="catalogue-preview-label">
                Proposed product categories · Subject to company confirmation
                and availability
              </p>
              <div className="product-grid">
                {products.map((p) => (
                  <Reveal key={p.slug}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <div className="catalogue-intro">
              <Wheat size={42} />
              <div>
                <h3>Your requirements. Our starting point.</h3>
                <p>
                  Our confirmed catalogue is being prepared. Tell us your
                  product, specifications and destination to explore a sourcing
                  enquiry.
                </p>
              </div>
              <Link href="/contact" className="button button-green">
                Make a Product Enquiry
              </Link>
            </div>
          )}
        </div>
      </section>
      <section className="global-section">
        <div className="container global-layout">
          <Reveal>
            <Eyebrow light>Local origins. International outlook.</Eyebrow>
            <h2>
              A world of opportunity.
              <br />
              <em>Connected by agriculture.</em>
            </h2>
            <p>
              We seek to connect Nigerian agricultural suppliers with overseas
              buyers, and local businesses with agricultural products and
              supplies from international markets.
            </p>
            <Link className="button button-outline-light" href="/global-trade">
              Explore Our Global Outlook
            </Link>
          </Reveal>
          <TradeMap />
        </div>
      </section>
      <section className="section values-section">
        <div className="container split-layout">
          <Reveal>
            <Eyebrow>The principles that guide us</Eyebrow>
            <h2>
              Better relationships.
              <br />
              <em>Better foundations.</em>
            </h2>
            <p className="section-lead">
              Meaningful trade takes more than moving products. It takes shared
              expectations and care at every stage.
            </p>
            <Link className="text-link" href="/compliance">
              Our commitment to responsible business
            </Link>
          </Reveal>
          <div className="principles-list">
            {principles.map((p) => (
              <Reveal key={p.title}>
                <div className="principle-item">
                  <span>
                    <Check size={18} />
                  </span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
