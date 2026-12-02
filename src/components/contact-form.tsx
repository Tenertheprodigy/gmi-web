"use client";
import Link from "next/link";
import Script from "next/script";
import { useRef, useState, useEffect, type FormEvent } from "react";
import { enquiryTypes } from "@/lib/enquiry-schema";
type Turnstile = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}
export function ContactForm({
  initialProduct = "",
  initialType = "General business enquiry",
  productOptions,
}: {
  initialProduct?: string;
  initialType?: string;
  productOptions: { slug: string; name: string }[];
}) {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{
    kind: "error" | "success";
    text: string;
  } | null>(null);
  const [fields, setFields] = useState<Record<string, string[]>>({});
  const [scriptReady, setScriptReady] = useState(false);
  const challengeRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const widget = useRef<string | undefined>(undefined);
  const token = useRef("");
  const startedAt = useRef(0);
  const submissionId = useRef("");
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  useEffect(() => {
    startedAt.current = Date.now();
    submissionId.current = crypto.randomUUID();
  }, []);
  useEffect(() => {
    if (!siteKey || !scriptReady || !challengeRef.current || !window.turnstile)
      return;
    widget.current = window.turnstile.render(challengeRef.current, {
      sitekey: siteKey,
      action: "business-enquiry",
      theme: "light",
      callback: (value: string) => {
        token.current = value;
      },
      "expired-callback": () => {
        token.current = "";
      },
      "error-callback": () => {
        token.current = "";
        setStatus({
          kind: "error",
          text: "The security check could not load. Please reload and try again.",
        });
      },
    });
    return () => {
      if (widget.current) window.turnstile?.remove(widget.current);
    };
  }, [siteKey, scriptReady]);
  function errorFor(name: string) {
    return fields[name] ? (
      <span id={`${name}-error`} className="field-error">
        {fields[name][0]}
      </span>
    ) : null;
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setStatus(null);
    setFields({});
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          consent: data.get("consent") === "on",
          startedAt: startedAt.current,
          submissionId: submissionId.current,
          turnstileToken: token.current,
        }),
        signal: AbortSignal.timeout(28000),
      });
      const result = await response.json();
      if (!response.ok) {
        setFields(result.fields || {});
        setStatus({
          kind: "error",
          text:
            result.error || "Unable to send your enquiry. Please try again.",
        });
      } else {
        setStatus({ kind: "success", text: result.message });
        form.reset();
        startedAt.current = Date.now();
        submissionId.current = crypto.randomUUID();
      }
    } catch {
      setStatus({
        kind: "error",
        text: "We could not confirm whether your enquiry was sent. Please retry; retries use the same reference to avoid duplicate emails.",
      });
    } finally {
      setPending(false);
      token.current = "";
      if (widget.current) window.turnstile?.reset(widget.current);
      setTimeout(() => statusRef.current?.focus(), 0);
    }
  }
  return (
    <form
      className="enquiry-form"
      onSubmit={submit}
      aria-label="Business enquiry"
    >
      <div className="form-grid">
        {[
          {
            name: "fullName",
            label: "Full name",
            autocomplete: "name",
            type: "text",
            placeholder: "Your full name",
            max: 120,
            required: true,
          },
          {
            name: "companyName",
            label: "Company name",
            autocomplete: "organization",
            type: "text",
            placeholder: "Your organisation",
            max: 160,
            required: true,
          },
          {
            name: "email",
            label: "Business email",
            autocomplete: "email",
            type: "email",
            placeholder: "you@company.com",
            max: 254,
            required: true,
          },
          {
            name: "phone",
            label: "Phone number (optional)",
            autocomplete: "tel",
            type: "tel",
            placeholder: "Include country code",
            max: 40,
            required: false,
          },
          {
            name: "country",
            label: "Country",
            autocomplete: "country-name",
            type: "text",
            placeholder: "Your country",
            max: 100,
            required: true,
          },
        ].map((f) => (
          <label className="form-field" key={f.name} htmlFor={f.name}>
            {f.label}
            {f.required ? " *" : ""}
            <input
              id={f.name}
              name={f.name}
              autoComplete={f.autocomplete}
              type={f.type}
              placeholder={f.placeholder}
              required={f.required}
              minLength={f.required && f.type !== "email" ? 2 : undefined}
              maxLength={f.max}
              aria-invalid={Boolean(fields[f.name])}
              aria-describedby={fields[f.name] ? `${f.name}-error` : undefined}
            />
            {errorFor(f.name)}
          </label>
        ))}
        <label className="form-field" htmlFor="enquiryType">
          Enquiry type *
          <select
            id="enquiryType"
            name="enquiryType"
            defaultValue={initialType}
            required
            aria-invalid={Boolean(fields.enquiryType)}
          >
            {enquiryTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {errorFor("enquiryType")}
        </label>
        <label className="form-field full-width" htmlFor="product">
          Product of interest (optional)
          <input
            id="product"
            name="product"
            list="product-options"
            defaultValue={initialProduct}
            placeholder="Tell us the commodity or agricultural supply you need"
            maxLength={120}
            aria-invalid={Boolean(fields.product)}
          />
          <datalist id="product-options">
            {productOptions.map((p) => (
              <option key={p.slug} value={p.name} />
            ))}
          </datalist>
          {errorFor("product")}
        </label>
        <label className="form-field full-width" htmlFor="message">
          Your message *
          <textarea
            id="message"
            name="message"
            placeholder="Share your product requirements, specifications, destination and any other details that will help us understand your enquiry."
            required
            minLength={20}
            maxLength={5000}
            aria-invalid={Boolean(fields.message)}
            aria-describedby={fields.message ? "message-error" : undefined}
          />
          {errorFor("message")}
        </label>
      </div>
      <div className="honeypot" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="form-consent">
        <input type="checkbox" name="consent" required />
        <span>
          I have read the <Link href="/privacy">Privacy Policy</Link> and
          acknowledge that my details will be used to respond to this business
          enquiry. *
        </span>
      </label>
      {errorFor("consent")}
      {siteKey && (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            onReady={() => setScriptReady(true)}
            onError={() =>
              setStatus({
                kind: "error",
                text: "The security check could not load. Please reload and try again.",
              })
            }
          />
          <div ref={challengeRef} style={{ marginBottom: 20 }} />
        </>
      )}
      <button className="button button-green" type="submit" disabled={pending}>
        {pending ? "Sending your enquiry…" : "Send Business Enquiry"}
      </button>
      <p className="form-footnote">
        * Required fields. Please don’t include identity documents or banking
        information.
      </p>
      {status && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role={status.kind === "error" ? "alert" : "status"}
          className={`form-status ${status.kind}`}
        >
          {status.text}
        </div>
      )}
    </form>
  );
}
