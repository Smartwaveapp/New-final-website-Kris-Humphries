import { HeroSection } from "@/components/home/hero-section";
import { NewsletterCta } from "@/components/home/newsletter-cta";
import { PartnersSection } from "@/components/home/partners-section";
import { PressSection } from "@/components/home/press-section";
import { QuickStatsSection } from "@/components/home/quick-stats-section";
import { TestimonialsCarousel } from "@/components/home/testimonials-carousel";
import { FOUNDATION_CONTACT } from "@/lib/constants/contact";
import { PARTNERS, PRESS_FEATURES, QUICK_STATS, TESTIMONIALS } from "@/lib/data/homepage";

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-24">
      <HeroSection />
      <QuickStatsSection stats={QUICK_STATS} />
      <TestimonialsCarousel testimonials={TESTIMONIALS} />
      <PartnersSection partners={PARTNERS} />
      <PressSection features={PRESS_FEATURES} />
      <NewsletterCta contactEmail={FOUNDATION_CONTACT.email} />
    </div>
  );
}
