import { HeroHeader } from "./components/header"
import { HeroSection } from "./components/hero-section"
import { TrustedBySection } from "./components/trusted-by-section"
import IntegrationsSection from "./components/integrations-section"
import { TestimonialsSection } from "./components/testimonials-section"
import { CTASection } from "./components/cta-section"
import FooterSection from "./components/footer-section"

export default function HomePage() {
  return (
    <>
      <HeroHeader />
      <main className="overflow-x-hidden">
        <HeroSection />
        <TrustedBySection />
        <IntegrationsSection />
        <TestimonialsSection />
        <CTASection />
        <FooterSection />
      </main>
    </>
  )
}
