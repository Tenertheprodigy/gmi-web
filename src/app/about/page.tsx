import Image from "next/image";
import { Check } from "lucide-react";
import { company, principles } from "@/config/company";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, Eyebrow, ContactCTA } from "@/components/shared";
import { Reveal } from "@/components/motion";
export const metadata = pageMetadata(
  "About Us",
  "Meet GMI Agro Solutions Ltd, a Nigerian company established to facilitate responsible agricultural sourcing, procurement, import and export.",
  "/about",
);
export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Our company"
        title="Rooted in purpose. Open to possibility."
        description="Bringing agricultural producers, suppliers and buyers closer through thoughtful, responsible trade."
      />
      <section className="section">
        <div className="container split-layout">
          <Reveal className="body-copy">
            <Eyebrow>A Nigerian company. An international outlook.</Eyebrow>
            <h2>
              Building connections
              <br />
              that help agriculture grow.
            </h2>
            <p>{company.description}</p>
            <p>
              Established in Nigeria, our company’s focus is to facilitate
              reliable agricultural trade between domestic and international
              markets. Our approach brings together responsible sourcing,
              product quality, efficient procurement and international trade
              coordination.
            </p>
            <p>
              We seek to build relationships around clear requirements,
              transparent terms and shared commercial goals. Each enquiry is
              assessed individually before any product, capacity or delivery
              arrangement is confirmed.
            </p>
          </Reveal>
          <Reveal className="detail-image">
            <Image
              src="/images/harvest.jpg"
              alt="Agricultural crops in a sunlit field; illustrative photography"
              fill
              sizes="(max-width:800px) 100vw, 50vw"
            />
          </Reveal>
        </div>
      </section>
      <section className="section cream-section">
        <div className="container mission-grid">
          <Reveal>
            <Eyebrow>Our mission</Eyebrow>
            <h2>Purpose in every connection.</h2>
            <p>{company.mission}</p>
          </Reveal>
          <Reveal>
            <Eyebrow>Our vision</Eyebrow>
            <h2>A future grown together.</h2>
            <p>{company.vision}</p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container split-layout">
          <div className="body-copy">
            <Eyebrow>Our business objectives</Eyebrow>
            <h2>
              A considered approach
              <br />
              to agricultural trade.
            </h2>
            <p>
              Develop procurement relationships aligned with buyer needs.
              Facilitate access to agricultural markets. Coordinate
              documentation and logistics. Build the foundations for long-term
              commercial relationships.
            </p>
            <h3>Commitment to responsible sourcing</h3>
            <p>
              We intend to consider supplier identity, product origin, quality
              requirements and relevant environmental and social risks in
              sourcing decisions. These are guiding commitments, not claims of
              certification or independently audited procedures.
            </p>
          </div>
          <div className="principles-list">
            {principles.map((p) => (
              <div className="principle-item" key={p.title}>
                <span>
                  <Check size={18} />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section cream-section">
        <div className="container body-copy">
          <Eyebrow>Company registration information</Eyebrow>
          <h2>A clear corporate identity.</h2>
          <dl className="facts">
            <div>
              <dt>Legal entity</dt>
              <dd>{company.name}</dd>
            </div>
            <div>
              <dt>Registration number</dt>
              <dd>{company.registration}</dd>
            </div>
            <div>
              <dt>Country of incorporation</dt>
              <dd>{company.country}</dd>
            </div>
            <div>
              <dt>Business activities</dt>
              <dd>
                Agricultural sourcing, procurement, import, export and
                distribution
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
