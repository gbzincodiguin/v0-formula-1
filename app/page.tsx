import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { TeamsSection } from "@/components/teams-section"
import { ChampionshipSection } from "@/components/championship-section"
import { HighlightsSection } from "@/components/highlights-section"
import { ContactSection } from "@/components/contact-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <TeamsSection />
      <ChampionshipSection />
      <HighlightsSection />
      <ContactSection />
    </main>
  )
}
