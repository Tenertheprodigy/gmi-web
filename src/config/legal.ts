export type LegalSection = {
  title: string;
  paragraphs: string[];
  items?: string[];
};
export const legalPages: Record<
  string,
  { title: string; description: string; sections: LegalSection[] }
> = {
  privacy: {
    title: "Privacy Policy",
    description:
      "How business enquiry information is intended to be handled by GMI Agro Solutions Ltd.",
    sections: [
      {
        title: "Who this policy concerns",
        paragraphs: [
          "GMI Agro Solutions Ltd (RC 9146679), incorporated in Nigeria, is responsible for personal information submitted through this website. This draft describes the intended website enquiry process and must be reviewed against the company’s approved privacy arrangements before public launch.",
        ],
      },
      {
        title: "Information collected",
        paragraphs: [
          "The business enquiry form collects your name, company name, email address, optional phone number, country, enquiry type, product of interest and message. Please do not include identity documents, bank details or other sensitive information in the form.",
          "The hosting service may process technical information such as request time, IP address and browser information. When configured, Cloudflare Turnstile processes device and network signals to protect the form from automated abuse.",
        ],
      },
      {
        title: "Purpose and basis for use",
        paragraphs: [
          "Enquiry information is intended to be used to assess and respond to business requests, discuss potential commercial arrangements, maintain relevant correspondence and protect the website against misuse. It is not used to enrol you in marketing communications.",
          "Before launch, the company must confirm the applicable lawful bases for each processing activity, including steps requested before entering a contract, legitimate business interests and any applicable legal obligations.",
        ],
      },
      {
        title: "Service providers and international transfers",
        paragraphs: [
          "When configured, enquiry messages are submitted to the company’s selected email delivery provider and recipient mailbox. The default integration supports Resend. Hosting and anti-spam providers also process information needed to operate their services.",
          "Providers may process information outside Nigeria. The company must review provider terms, data locations and any required transfer safeguards before enabling the form in production. Personal data is not sold through this website.",
        ],
      },
      {
        title: "Retention and security",
        paragraphs: [
          "Enquiry data is transmitted to the configured email provider; this application does not maintain an enquiry database. Copies may remain with the provider and in the recipient mailbox according to their settings and the company’s approved retention schedule.",
          "Access controls, retention periods and deletion procedures require company confirmation before launch. Security measures reduce risk but cannot guarantee absolute security. The application avoids recording form contents in its own logs.",
        ],
      },
      {
        title: "Your requests",
        paragraphs: [
          "You may contact the company to request information about the handling of your personal data or to ask for access, correction, deletion or other applicable rights. Requests will need to be assessed against applicable requirements and identity verification needs. Use the verified company email shown on the contact page once configured.",
          "The company must designate its privacy contact and confirm its request and complaint handling procedure before publication.",
        ],
      },
      {
        title: "Cookies and changes",
        paragraphs: [
          "This website includes no advertising or analytics integrations by default. Essential technical storage may be used by hosting or anti-spam services. Any later tracking integrations require a fresh privacy and consent review.",
          "An approved effective date and change history will be added when the company completes its policy review.",
        ],
      },
    ],
  },
  terms: {
    title: "Website Terms of Use",
    description:
      "Terms for using the corporate website of GMI Agro Solutions Ltd.",
    sections: [
      {
        title: "About this website",
        paragraphs: [
          "This website introduces GMI Agro Solutions Ltd (RC 9146679), a Nigerian agricultural trading company. Information is provided for general business purposes and to invite enquiries.",
        ],
      },
      {
        title: "Product and service information",
        paragraphs: [
          "Content does not constitute a binding quotation, offer to supply, guarantee of stock, delivery commitment or representation of export capacity. Product specifications, sourcing, packaging, quantities, pricing and availability require individual confirmation.",
          "Any example products or illustrative routes are identified as such. Stock imagery does not depict company-owned facilities, goods or personnel unless explicitly confirmed.",
        ],
      },
      {
        title: "Commercial agreements",
        paragraphs: [
          "Submitting an enquiry does not create a supply contract or partnership. Transactions are subject to separate written commercial terms, relevant checks and applicable requirements. No payment should be made solely on the basis of website content.",
        ],
      },
      {
        title: "Acceptable use",
        paragraphs: [
          "Use the website lawfully and provide accurate enquiry information. Do not attempt unauthorized access, submit malicious code, interfere with the service or use the form for spam or impersonation.",
        ],
      },
      {
        title: "Intellectual property and external resources",
        paragraphs: [
          "Website branding and original content are intended for GMI Agro Solutions Ltd. Third-party photographs, fonts and software remain subject to their respective licences. See the photography credits for image sources.",
          "External references are provided for context. Their inclusion does not imply endorsement, a commercial partnership or control over third-party content.",
        ],
      },
      {
        title: "Availability and responsibility",
        paragraphs: [
          "The company intends to keep information accurate but content may change or be incomplete. Users should confirm material commercial information directly. Website access may be interrupted for maintenance or technical reasons.",
          "Any limitation of liability, governing law and dispute provisions must be approved by the company’s legal adviser before public launch. Nothing in this draft seeks to exclude rights or obligations that cannot lawfully be excluded.",
        ],
      },
    ],
  },
  compliance: {
    title: "Compliance Statement",
    description:
      "The intended approach of GMI Agro Solutions Ltd to responsible and lawful agricultural trade.",
    sections: [
      {
        title: "The status of these commitments",
        paragraphs: [
          "GMI Agro Solutions Ltd (RC 9146679) intends to develop the practices described below as part of its agricultural trading activities. This statement sets out commitments and proposed procedures. It does not claim certifications, trade licences, completed audits or that every procedure has already been implemented.",
        ],
      },
      {
        title: "Lawful international trade",
        paragraphs: [
          "The company intends to assess requirements applicable to each product, destination, origin and transaction before proceeding. Import and export permissions, product standards and relevant restrictions must be confirmed for the particular transaction.",
        ],
      },
      {
        title: "Commercial documentation",
        paragraphs: [
          "Transactions are intended to be supported by appropriate contracts, quotations, commercial invoices, shipping documents and other records relevant to the agreed trade. Documentation requirements will vary by commodity and destination.",
        ],
      },
      {
        title: "Supplier and buyer due diligence",
        paragraphs: [
          "The proposed approach includes verifying counterparty identity, understanding the commercial purpose, checking product requirements and assessing relevant trade and payment risks. Verification methods and escalation responsibilities require company approval.",
        ],
      },
      {
        title: "Responsible sourcing",
        paragraphs: [
          "The company seeks to consider product origin, supplier suitability and relevant environmental and social risks. Responsible sourcing is a guiding commitment, not a sustainability certification or a claim of audited supply chains.",
        ],
      },
      {
        title: "Anti-bribery and anti-corruption",
        paragraphs: [
          "The company’s stated commitment is to conduct business without bribery, improper inducements or corrupt practices. Written rules for gifts, conflicts of interest, reporting concerns and handling potential breaches must be approved and communicated before implementation.",
        ],
      },
      {
        title: "Financial records and commercial payments",
        paragraphs: [
          "The company intends to maintain financial records that connect receipts and payments to legitimate agricultural transactions. Payments are to be made through authorized financial service providers, subject to their approval and the relevant commercial terms.",
          "Payment instructions should be verified through established company channels before settlement. GMI Agro Solutions Ltd does not provide banking, payment processing, remittance or financial intermediary services.",
        ],
      },
      {
        title: "Review and accountability",
        paragraphs: [
          "Company management must confirm responsibility, resources and review arrangements for implementing these commitments. Counterparties may request relevant corporate or transaction documentation during commercial discussions.",
        ],
      },
    ],
  },
  "corporate-information": {
    title: "Corporate Information",
    description: "Legal identity and business scope of GMI Agro Solutions Ltd.",
    sections: [
      {
        title: "Registered identity",
        paragraphs: [
          "Legal name: GMI Agro Solutions Ltd. Registration number: RC 9146679. Country of incorporation: Nigeria. These particulars were supplied by the company for this website and should be verified against corporate records during onboarding.",
        ],
      },
      {
        title: "Business activities",
        paragraphs: [
          "Industry: agriculture, commodity trading, import and export. Business model: agricultural sourcing, procurement, distribution and international trade.",
          "The company is established to facilitate sourcing and export of Nigerian agricultural commodities, procurement of agricultural products and supplies from international markets, and coordination of domestic and international supply chains.",
        ],
      },
      {
        title: "Contact and registered office",
        paragraphs: [
          "Verified contact details and the registered office address are maintained centrally and will be displayed on the contact page when supplied and approved by the company. No unconfirmed address, telephone number or employee identity is published.",
        ],
      },
      {
        title: "Scope of website statements",
        paragraphs: [
          "The website does not assert an established trading history, trade volumes, customer relationships, certifications, trade licences or payment-provider partnerships. Corporate registration is not presented as evidence of approval for a particular import, export or regulated activity.",
        ],
      },
      {
        title: "Corporate documentation requests",
        paragraphs: [
          "Financial institutions and potential commercial counterparties can request relevant company documentation through the business enquiry process. Documents should be shared through a suitable secure channel after the request and recipient have been verified.",
        ],
      },
    ],
  },
};
