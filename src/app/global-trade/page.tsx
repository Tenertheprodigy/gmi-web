import { Check } from "lucide-react";
import { TradeMap } from "@/components/trade-map";
import { PageHero, ContactCTA, Eyebrow } from "@/components/shared";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Global Trade",
  "Understand GMI Agro Solutions Ltd’s intended agricultural import and export transaction lifecycle, trade documentation and commercial settlement.",
  "/global-trade",
);
const stages = [
  [
    "Start with a trade enquiry",
    "A buyer or supplier submits the product, intended use, destination and commercial requirements.",
  ],
  [
    "Establish the requirements",
    "Product specifications, procurement scope, quality expectations and relevant trade requirements are clarified.",
  ],
  [
    "Agree the commercial terms",
    "A quotation and contractual terms are agreed, including price, responsibilities, delivery arrangements and payment conditions.",
  ],
  [
    "Prepare the documentation",
    "Relevant invoices, contracts and trade documentation are prepared according to the transaction and destination requirements.",
  ],
  [
    "Settle the business payment",
    "Business payments are settled through approved financial service providers in accordance with agreed terms and applicable requirements.",
  ],
  [
    "Prepare the goods",
    "Agricultural goods are prepared for transportation, with packaging and inspection requirements addressed as agreed.",
  ],
  [
    "Coordinate delivery & reconciliation",
    "Shipping, delivery, documentation and commercial reconciliation are coordinated with the relevant counterparties.",
  ],
];
export default function Trade() {
  return (
    <>
      <PageHero
        eyebrow="Global trade"
        title="Agriculture connects us."
        description="A Nigerian base. An international perspective. An ambition to connect agricultural resources with commercial opportunity."
        image="/images/containers.jpg"
      />
      <section className="global-section">
        <div className="container global-layout">
          <div>
            <Eyebrow light>Our intended international activities</Eyebrow>
            <h2>
              Opening conversations
              <br />
              <em>across borders.</em>
            </h2>
            <p>
              GMI Agro Solutions Ltd seeks to connect Nigerian agricultural
              suppliers with overseas buyers and source agricultural products,
              equipment and supplies from international suppliers.
            </p>
            <p>
              Markets and routes depend on product suitability, counterparties,
              applicable requirements and commercial agreements. The map
              illustrates possibilities, not existing operations.
            </p>
          </div>
          <TradeMap />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="trade-intro">
            <Eyebrow>From enquiry to delivery</Eyebrow>
            <h2>
              A clear path through
              <br />
              the trade process.
            </h2>
            <p className="section-lead">
              Our intended commercial transaction lifecycle. The sequence and
              responsibilities are agreed for each transaction and may vary with
              its requirements.
            </p>
          </div>
          <ol className="lifecycle">
            {stages.map(([title, text]) => (
              <li key={title}>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section cream-section">
        <div className="container body-copy">
          <Eyebrow>The commercial side of agricultural trade</Eyebrow>
          <h2>International Trade & Settlement.</h2>
          <p>
            Cross-border agricultural transactions can involve payments in
            different currencies and jurisdictions. GMI Agro Solutions Ltd’s
            payment requirements arise from its own agricultural sourcing,
            procurement, import, export and distribution activities.
          </p>
          <div className="settlement-grid">
            {[
              "Payments to overseas suppliers",
              "Receipt of export proceeds from international buyers",
              "Freight and logistics payments",
              "Agricultural equipment procurement",
              "Foreign currency conversion for commercial obligations",
              "Commercial invoice settlement",
            ].map((t) => (
              <div className="settlement-item" key={t}>
                <Check size={18} />
                {t}
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            Transactions are intended to be supported by relevant contracts,
            invoices and trade documentation, with settlement through financial
            service providers authorized for the applicable activity. Provider
            access and transaction approval are subject to their onboarding and
            compliance requirements.
          </p>
          <p>
            GMI Agro Solutions Ltd does not offer payment processing, banking,
            remittance or financial intermediary services. No partnership or
            approval from a financial service provider is claimed.
          </p>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
