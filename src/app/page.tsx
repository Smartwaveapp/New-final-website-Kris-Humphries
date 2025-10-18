import ContactForm from "@/components/forms/ContactForm";
import DonationConfirmationCard from "@/components/marketing/DonationConfirmationCard";
import NewsletterExperience from "@/components/marketing/NewsletterExperience";
import Container from "@/components/layout/Container";
import ContentCardGrid from "@/components/ui/ContentCardGrid";
import HeroSection from "@/components/ui/HeroSection";
import LocationShowcase from "@/components/ui/LocationShowcase";
import PartnerLogoGrid from "@/components/ui/PartnerLogoGrid";
import PressMentionGrid from "@/components/ui/PressMentionGrid";
import SectionHeader from "@/components/ui/SectionHeader";
import TestimonialCarousel from "@/components/ui/TestimonialCarousel";
import {
  contentCards,
  locations,
  partners,
  pressMentions,
  stats,
  testimonials,
} from "@/data";

const HomePage = () => {
  return (
    <main>
      <HeroSection
        badge="Humphries Foundation"
        title="Investing in community-designed health, education, and opportunity"
        description="We back local leaders, scholars, and families with flexible capital, data, and care infrastructure that unlock belonging and lasting change."
        highlight="Every 2024 donation unlocked with a 1:1 match"
        meta={<span>Active with partners across {locations.length} regions and {stats.length} signature initiatives.</span>}
        primaryAction={{ label: "Make a donation", href: "#connect" }}
        secondaryAction={{ label: "Explore programs", href: "#programs", variant: "secondary" }}
        stats={stats}
        panelSubtitle="Four signature metrics we measure weekly with community partners."
      />

      <section aria-label="Newsletter invitation">
        <Container>
          <NewsletterExperience />
        </Container>
      </section>

      <section id="programs" aria-labelledby="programs-heading">
        <Container>
          <SectionHeader
            id="programs-heading"
            eyebrow="Programs"
            title="Co-designed initiatives advancing equity"
            description="Each program combines local leadership with flexible capital, evaluation, and wraparound support to accelerate community visions."
          />
          <ContentCardGrid cards={contentCards} />
        </Container>
      </section>

      <section id="partners" aria-labelledby="partners-heading">
        <Container>
          <SectionHeader
            id="partners-heading"
            eyebrow="Partners"
            title="We build lasting coalitions"
            description="From grassroots collectives to research universities, our partners co-author strategy and share decision-making authority."
            align="left"
          />
          <PartnerLogoGrid partners={partners} />
        </Container>
      </section>

      <section id="press" aria-labelledby="press-heading">
        <Container>
          <SectionHeader
            id="press-heading"
            eyebrow="Press"
            title="Stories amplifying our shared work"
            description="Journalists and storytellers spotlight how communities are shaping healthier, more joyful futures."
          />
          <PressMentionGrid mentions={pressMentions} />
        </Container>
      </section>

      <section id="testimonials" aria-label="Community testimonials">
        <Container>
          <TestimonialCarousel testimonials={testimonials} />
        </Container>
      </section>

      <section id="locations" aria-labelledby="locations-heading">
        <Container>
          <SectionHeader
            id="locations-heading"
            eyebrow="Where we work"
            title="Multi-state collaboration rooted in place"
            description="Regional teams co-design initiatives with governments, clinics, and collectives to center each community's priorities."
            align="left"
          />
          <LocationShowcase locations={locations} />
        </Container>
      </section>

      <section id="connect" aria-labelledby="connect-heading">
        <Container>
          <SectionHeader
            id="connect-heading"
            eyebrow="Connect"
            title="Let's design what's next together"
            description="Share your ideas for partnership, funding, or storytelling—we'll connect you with the right team lead."
            align="left"
          />
          <div
            style={{
              display: "grid",
              gap: "2rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              alignItems: "start",
            }}
          >
            <ContactForm />
            <DonationConfirmationCard />
          </div>
        </Container>
      </section>
    </main>
  );
};

export default HomePage;
