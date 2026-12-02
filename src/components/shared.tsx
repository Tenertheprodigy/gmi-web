import Link from "next/link";
import Image from "next/image";
import { Sprout } from "lucide-react";
import { Brand } from "./brand";
import { company, navigation } from "@/config/company";
import { Reveal } from "./motion";
export function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <span />
      {children}
    </p>
  );
}
export function PageHero({
  eyebrow,
  title,
  description,
  image = "/images/field.jpg",
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
}) {
  return (
    <section className="page-hero">
      <Image src={image} alt="" fill priority sizes="100vw" />
      <div className="page-hero-overlay" />
      <div className="container">
        <Reveal>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p>{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
export function ContactCTA() {
  return (
    <section className="contact-cta">
      <div className="container cta-inner">
        <Reveal>
          <Eyebrow light>A conversation is where growth begins</Eyebrow>
          <h2>
            Let’s grow
            <br />
            <em>across borders.</em>
          </h2>
        </Reveal>
        <div>
          <p>
            For producers, suppliers, international buyers and distribution
            partners. Let’s explore what we can grow together.
          </p>
          <Link className="button button-cream" href="/contact">
            Start a Conversation
          </Link>
        </div>
        <Sprout className="cta-leaf" aria-hidden="true" />
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-intro">
            <Link href="/" aria-label="GMI Agro Solutions Ltd home">
              <Brand light />
            </Link>
            <p>
              Rooted in Nigeria.
              <br />
              Connected to possibility.
            </p>
            <span className="footer-registration">
              {company.name} · {company.registration}
            </span>
          </div>
          <div>
            <h3>Explore</h3>
            {navigation.slice(1, 5).map(([label, href]) => (
              <Link href={href} key={href}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Our commitments</h3>
            <Link href="/compliance">Compliance Statement</Link>
            <Link href="/corporate-information">Corporate Information</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
          </div>
          <div>
            <h3>Let’s connect</h3>
            <p>
              Agricultural sourcing, procurement
              <br />
              and international trade.
            </p>
            <Link href="/contact">Make a business enquiry</Link>
            {company.email && (
              <a href={`mailto:${company.email}`}>{company.email}</a>
            )}
            <p className="footer-country">Nigeria</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </span>
          <Link href="/image-credits">Illustrative photography & credits</Link>
        </div>
      </div>
    </footer>
  );
}
