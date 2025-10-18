import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

import SponsorshipInquiryForm from '@/components/sponsorship/SponsorshipInquiryForm';
import styles from './SponsorshipPage.module.css';

const heroStats = [
  {
    label: 'students gained industry-backed mentorship last year',
    value: '1,850+'
  },
  {
    label: 'career exploration hours delivered alongside sponsors',
    value: '12,400'
  },
  {
    label: 'college and career access partners nationwide',
    value: '68'
  }
];

const tiers = [
  {
    name: 'Platinum',
    value: '$75,000',
    valueSuffix: 'headline collaborator',
    description: 'Shape national summits and future labs, co-create scholarships, and stand alongside students on the biggest stages of the year.',
    benefits: [
      'Title sponsorship at our flagship Innovation Summit with keynote spotlight',
      'Co-branded STEM scholarships for 20 fellows, including selection committee seat',
      'Curated press opportunities with national outlets and branded storytelling assets',
      'Executive fireside chat with mentorship cohort and board leadership',
      'VIP access for 20 team members to showcases, labs, and backstage experiences'
    ]
  },
  {
    name: 'Gold',
    value: '$40,000',
    valueSuffix: 'regional program champion',
    featured: true,
    description: 'Fund immersive camps, provide mentors, and unlock direct collaboration with our alumni entrepreneurs and coaches.',
    benefits: [
      'Naming recognition for a regional Future Lab or innovation camp',
      'Hands-on mentorship activations with our fellows and alumni founders',
      'Customized volunteer playbook for employee engagement and DEI storytelling',
      'Private briefing with program directors and quarterly impact dashboards',
      'Featured placement in national newsletter and event programming'
    ]
  },
  {
    name: 'Silver',
    value: '$20,000',
    valueSuffix: 'camp underwriter',
    description: 'Underwrite hands-on camp experiences, provide emerging talent pathways, and stay connected through dedicated impact reporting.',
    benefits: [
      'Logo placement at two seasonal camps and digital recognition throughout the year',
      'Talent pipeline programming with student resume books and recruiting events',
      'Opportunity to host a skills workshop or site visit with cohorts',
      'Quarterly impact report with stories and metrics tailored to your priorities',
      'Invitation to mentorship roundtables and annual sponsor forum'
    ]
  },
  {
    name: 'Community',
    value: '$7,500',
    valueSuffix: 'access partner',
    description: 'Support scholarships, family stipends, and travel funds that remove barriers for first-generation innovators.',
    benefits: [
      'Recognition on our website and at local showcases',
      'Quarterly highlight of the student cohort you underwrite',
      'Shared social assets celebrating your team’s commitment to access',
      'Invitations to mentorship mixers and virtual classroom visits',
      'Impact digest summarizing milestones your gift unlocks'
    ]
  }
] as const;

const sponsorShowcase = [
  {
    name: 'Apollo Labs',
    tier: 'Platinum',
    logo: '/images/sponsors/apollo-labs.svg',
    quote:
      'Partnering with Forward Future has deepened our talent pipeline and reaffirmed our commitment to first-generation innovators. Their team made it effortless to activate employees nationwide.',
    person: 'Jordan Reese',
    role: 'Chief Innovation Officer'
  },
  {
    name: 'Brightline Tech',
    tier: 'Gold',
    logo: '/images/sponsors/brightline-tech.svg',
    quote:
      'The Gold partnership aligned perfectly with our regional strategy. We hosted our first student lab on campus and saw measurable impact in just one quarter.',
    person: 'Priya Patel',
    role: 'Director of Social Impact'
  },
  {
    name: 'Harbor Bank',
    tier: 'Silver',
    logo: '/images/sponsors/harbor-bank.svg',
    quote:
      'Forward Future makes community investment tangible. Our team mentors financial literacy cohorts and we see those skills show up in scholarship interviews.',
    person: 'Miguel Alvarez',
    role: 'VP, Community Partnerships'
  },
  {
    name: 'Momentum Inc',
    tier: 'Gold',
    logo: '/images/sponsors/momentum-inc.svg',
    quote:
      'Employee engagement is the differentiator. The mentorship activation toolkit helped 120 Momentum teammates plug in with ease.',
    person: 'Dana Yoon',
    role: 'Sr. Director of People Experience'
  },
  {
    name: 'Skyline Ventures',
    tier: 'Platinum',
    logo: '/images/sponsors/skyline-ventures.svg',
    quote:
      'Our partnership incubated four student-led ventures now piloting with corporate mentors. Forward Future is redefining early talent readiness.',
    person: 'Alex Martin',
    role: 'Managing Partner'
  },
  {
    name: 'Community Makers Collective',
    tier: 'Community',
    logo: '/images/sponsors/community-makers.svg',
    quote:
      'Funding travel and stipends has immediate impact. Families see what’s possible when barriers are removed. This community truly celebrates every milestone.',
    person: 'Sasha Li',
    role: 'Executive Director'
  }
] as const;

export const metadata: Metadata = {
  title: 'Sponsorship Opportunities',
  description:
    'Explore Platinum, Gold, Silver, and Community sponsorship tiers that fuel Forward Future Initiative programming, camps, and student scholarships.'
};

const tierOptions = tiers.map((tier) => ({ name: `${tier.name} Tier`, value: tier.name }));

const CheckIcon = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M9 12.5l2.2 2 4.2-4.7"
      stroke="#1d4ed8"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function SponsorshipPage() {
  return (
    <div className={styles.page}>
      <section className={`${styles.section} ${styles.hero}`}>
        <div>
          <span className={styles.heroEyebrow}>Partnerships</span>
          <h1 className={styles.heroHeading}>Sponsor the next generation of problem solvers.</h1>
          <p className={styles.heroLead}>
            Join companies and foundations funding immersive learning, mentorship, and workforce experiences for first-generation
            innovators. Your sponsorship fuels year-round programming and student scholarships across the country.
          </p>
        </div>
        <div className={styles.heroStats}>
          {heroStats.map((stat) => (
            <div key={stat.label} className={styles.statCard}>
              <div className={styles.statValue}>{stat.value}</div>
              <p className={styles.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="packages">
        <div className={styles.tierSectionHeader}>
          <span className={styles.ribbon}>Tiered sponsorships</span>
          <h2 className={styles.tierHeading}>Packages designed for bold partners.</h2>
          <p className={styles.tierIntro}>
            Whether you are shaping national conversation or opening doors in your hometown, our tiered packages make it easy to align
            your resources with the experiences students need most.
          </p>
        </div>
        <div className={styles.tierGrid}>
          {tiers.map((tier) => (
            <article key={tier.name} className={styles.tierCard}>
              {tier.featured ? <span className={styles.ribbon}>Most popular</span> : null}
              <div>
                <p className={styles.tierLabel}>{tier.name} tier</p>
                <p className={styles.tierValue}>
                  {tier.value} <span>{tier.valueSuffix}</span>
                </p>
                <p className={styles.tierDescription}>{tier.description}</p>
              </div>
              <ul className={styles.benefitList}>
                {tier.benefits.map((benefit) => (
                  <li key={benefit} className={styles.benefitItem}>
                    <span className={styles.benefitIcon}>
                      <CheckIcon />
                    </span>
                    <span className={styles.benefitText}>{benefit}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.showcaseSection}`} id="impact">
        <div>
          <span className={styles.heroEyebrow}>Current &amp; past sponsors</span>
          <h2 className={styles.tierHeading}>A community of mentors, innovators, and believers.</h2>
          <p className={styles.tierIntro}>
            Sponsors partner with us to co-create future-ready programs, invest in scholarships, and celebrate student stories.
            Here’s a look at who powers the movement and what they have to say.
          </p>
        </div>
        <div className={styles.logoGrid}>
          {sponsorShowcase.map((sponsor) => (
            <figure key={sponsor.name} className={styles.logoCard}>
              <Image src={sponsor.logo} alt={`${sponsor.name} logo`} width={160} height={80} />
            </figure>
          ))}
        </div>
        <div className={styles.quoteGrid}>
          {sponsorShowcase.map((sponsor) => (
            <article key={`${sponsor.name}-quote`} className={styles.quoteCard}>
              <span className={styles.quoteMark}>&ldquo;</span>
              <p className={styles.quoteText}>{sponsor.quote}</p>
              <p className={styles.quoteAttribution}>
                {sponsor.person}, {sponsor.role}
                <br />
                {sponsor.name} &middot; {sponsor.tier} partner
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.ctaSection}`}>
        <div>
          <h3 className={styles.ctaHeading}>Build a partnership plan your leadership will love.</h3>
          <p className={styles.ctaDescription}>
            Download our sponsorship deck for detailed deliverables, impact metrics, and activation timelines. Already convinced? Share it
            with stakeholders and make your investment official.
          </p>
        </div>
        <div className={styles.ctaActions}>
          <a className={styles.ctaPrimary} href="/downloads/forward-future-sponsorship-deck.pdf" download>
            Download sponsorship deck
          </a>
          <Link className={styles.ctaSecondary} href="/donate">
            Visit the Donate page
          </Link>
        </div>
      </section>

      <section className={`${styles.section} ${styles.inquirySection}`} id="inquire">
        <div>
          <h2 className={styles.inquiryHeading}>Ready to talk about impact?</h2>
          <p className={styles.inquiryDescription}>
            Share a few details about your organization and which tier fits best. Our partnerships team will respond within two business days to
            align on next steps, schedule a discovery call, and map out your first activation.
          </p>
        </div>
        <SponsorshipInquiryForm tiers={tierOptions} />
      </section>
    </div>
  );
}
