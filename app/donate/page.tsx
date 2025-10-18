import type { Metadata } from "next";
import type { ComponentPropsWithoutRef, JSX } from "react";

const EIN = "82-7654321";
const whatsappLink =
  "https://wa.me/12135551045?text=Hello%20Radiant%20Futures%20Foundation%2C%20I%20just%20completed%20a%20bank%20transfer%20donation.%20Here%20is%20my%20receipt%20for%20verification.";
const donationEmail = "donations@radiantfutures.org";

type IconProps = ComponentPropsWithoutRef<"svg">;

type BankDetail = {
  label: string;
  value: string;
  helper?: string;
  Icon: (props: IconProps) => JSX.Element;
};

type UsageHighlight = {
  title: string;
  body: string;
};

const bankDetails: BankDetail[] = [
  {
    label: "Bank Name",
    value: "First Horizon Community Bank",
    helper: "200 Jefferson Avenue, Memphis, TN 38103",
    Icon: BankIcon
  },
  {
    label: "Account Name",
    value: "Radiant Futures Foundation",
    helper: "501(c)(3) public charity",
    Icon: BuildingIcon
  },
  {
    label: "Account Number",
    value: "000123456789",
    Icon: IdIcon
  },
  {
    label: "Routing (ABA)",
    value: "084106768",
    helper: "Use for U.S. domestic transfers",
    Icon: CompassIcon
  },
  {
    label: "SWIFT / BIC",
    value: "FTNBUS44",
    helper: "Required for international wires",
    Icon: GlobeIcon
  },
  {
    label: "Memo / Reference",
    value: "Radiant Futures Donation",
    helper: "Include to help us match your gift",
    Icon: HeartIcon
  }
];

const usageHighlights: UsageHighlight[] = [
  {
    title: "Education & Mentorship",
    body: "Scholarships, tutoring circles, and paid internships connect students with mentors and industry pathways."
  },
  {
    title: "Wellness & Stability",
    body: "Emergency housing and wellness counseling provide families the stability they need to participate in our programs."
  },
  {
    title: "Community Innovation",
    body: "Neighborhood micro-grants fund resident-led solutions that expand access to healthy food and safe recreation."
  }
];

export const metadata: Metadata = {
  title: "Donate by Verified Bank Transfer",
  description:
    "Follow the secure banking instructions to complete your gift to Radiant Futures Foundation via verified bank transfer.",
  openGraph: {
    title: "Donate to Radiant Futures Foundation",
    description:
      "Support education, wellness, and community innovation by completing a verified bank transfer using our secure instructions.",
    url: "/donate",
    siteName: "Radiant Futures Foundation",
    type: "website",
    images: [
      {
        url: "/images/og-donate.svg",
        width: 1200,
        height: 630,
        alt: "Donate securely to Radiant Futures Foundation"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Donate by Bank Transfer | Radiant Futures Foundation",
    description:
      "Use our verified banking instructions to send your donation and keep our programs thriving.",
    images: ["/images/og-donate.svg"]
  }
};

export default function DonatePage() {
  return (
    <div className="donate-page">
      <section className="donate-hero">
        <h1>Donate by Verified Bank Transfer</h1>
        <p>
          Your generosity provides life-changing access to education, wellness, and opportunity. Follow the verified
          instructions below to send your contribution directly to the Radiant Futures Foundation finance team.
        </p>
      </section>

      <section className="donate-instruction-card">
        <header>
          <h2>Secure banking details</h2>
          <p>
            Use the verified account information below to complete your transfer. Each donation is reconciled by our
            finance team and matched with the memo you include so we can confirm your gift quickly.
          </p>
        </header>
        <div className="donate-instruction-grid" role="list">
          {bankDetails.map(({ label, value, helper, Icon }) => (
            <div className="donate-instruction-item" role="listitem" key={label}>
              <span className="donate-icon" aria-hidden="true">
                <Icon />
              </span>
              <div>
                <strong>{label}</strong>
                <span>{value}</span>
                {helper ? <small>{helper}</small> : null}
              </div>
            </div>
          ))}
        </div>
        <div className="donate-highlight" aria-label="International transfer guidance">
          <strong>International donors</strong>
          <p>Please provide your bank with the SWIFT / BIC code above and include the reference note in your memo.</p>
          <ul>
            <li>Notify us with your transfer receipt so we can release your acknowledgement without delay.</li>
            <li>All incoming wires are monitored for security and matched to the memo you provide.</li>
            <li>Receipts and impact reporting are delivered digitally within 24 hours of verification.</li>
          </ul>
        </div>
      </section>

      <section className="donate-verification">
        <div>
          <h3>Thank you for fueling lasting change</h3>
          <p>
            After submitting your transfer, share your confirmation so we can verify it within one business day. Our team
            will respond with a digital receipt and a snapshot of the impact you are creating.
          </p>
        </div>
        <div className="contact-links">
          <a className="donate-chip" href={whatsappLink} target="_blank" rel="noreferrer">
            <ChatIcon aria-hidden="true" />
            <span>WhatsApp verification</span>
          </a>
          <a className="donate-chip" href={`mailto:${donationEmail}?subject=Bank%20Transfer%20Receipt`}>
            <MailIcon aria-hidden="true" />
            <span>{donationEmail}</span>
          </a>
          <span className="donate-chip">
            <ShieldIcon aria-hidden="true" />
            <span>EIN {EIN}</span>
          </span>
        </div>
        <p>
          Transparency matters to us. Your gift is stewarded by an independent audit committee, and every dollar enters
          programs that are tracked and reported back to our donors quarterly.
        </p>
      </section>

      <section className="donate-supporting">
        <div>
          <h3>How your donation is used</h3>
          <p>
            We invest 87¢ of every donated dollar directly into community-led initiatives. The remainder powers the
            infrastructure that keeps our programs accountable and scalable.
          </p>
        </div>
        <div className="donate-usage-cards">
          {usageHighlights.map((item) => (
            <article className="donate-card" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
        <div className="donate-story">
          <div className="donate-highlight">
            <strong>Trusted, transparent giving</strong>
            <p>We are proud to be a Guidestar Platinum charity with audited financials published annually.</p>
            <ul>
              <li>Quarterly impact dashboards delivered to every donor.</li>
              <li>Independent verification of all restricted gifts.</li>
              <li>Community advisors approve every new initiative we fund.</li>
            </ul>
          </div>
          <figure className="donate-quote">
            <blockquote>
              <p>
                “The foundation didn’t just fund my scholarship — they paired me with a mentor and helped me launch a
                business that now employs three of my classmates.”
              </p>
            </blockquote>
            <figcaption>
              <span>Jordan Matthews</span>
              <small>Entrepreneurship Fellow, Class of 2023</small>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}

function BankIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 9h18L12 3 3 9Z" />
      <path d="M4 22h16" />
      <path d="M6 9v7" />
      <path d="M10 9v7" />
      <path d="M14 9v7" />
      <path d="M18 9v7" />
    </svg>
  );
}

function BuildingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 22V4a1 1 0 0 1 1-1h6l9 9v10" />
      <path d="M9 3v5h5" />
      <path d="M9 13h2" />
      <path d="M9 17h2" />
    </svg>
  );
}

function IdIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x={3} y={4} width={18} height={16} rx={2} />
      <circle cx={9} cy={12} r={2} />
      <path d="M14 9h4" />
      <path d="M14 13h4" />
      <path d="M8 16c.6-1.4 2.4-1.4 3 0" />
    </svg>
  );
}

function CompassIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx={12} cy={12} r={9} />
      <path d="m10 14 1.1-3.3L14.4 10 13 13.9 10 14Z" />
      <path d="m6.4 17.6 3-7.6 7.6-3-3 7.6-7.6 3Z" />
    </svg>
  );
}

function GlobeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx={12} cy={12} r={9} />
      <path d="M3 12h18" />
      <path d="M12 3a15 15 0 0 0 0 18" />
      <path d="M12 3a15 15 0 0 1 0 18" />
    </svg>
  );
}

function HeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2 6.4 6.4a1 1 0 0 0 1.4 0l6.4-6.4 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z" />
    </svg>
  );
}

function ChatIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.7a8.6 8.6 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.44 8.44 0 0 1 8 8.4Z" />
    </svg>
  );
}

function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x={3} y={5} width={18} height={14} rx={2} />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function ShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3 4.5 6v6c0 5.6 3.6 9 7.5 9s7.5-3.4 7.5-9V6L12 3Z" />
      <path d="m9.5 12 1.8 1.8 3.2-3.2" />
    </svg>
  );
}
