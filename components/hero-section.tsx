import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with parallax effect */}
      <div
        className="absolute inset-0 parallax-bg"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url('/f1-sunset-race.png')`,
        }}
      />

      {/* Racing line animation */}
      <div className="absolute top-1/2 left-0 w-2 h-0.5 bg-accent race-line opacity-60" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="mx-auto mb-6 flex items-center justify-center" style={{ width: "400px", height: "auto" }}>
            <img src="/liga-ccm-logo.png" alt="Liga CCM Logo" className="w-full h-auto object-contain" />
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold mb-4 text-white"
            style={{ fontFamily: "Raceline, var(--font-orbitron), Orbitron, monospace" }}
          >
            LIGA CCM
          </h1>
          <p className="text-xl md:text-2xl mb-2 font-light text-white">A LIGA DE AUTOMOBILISMO VIRTUAL</p>
          <p className="text-lg md:text-xl text-white mb-8">Onde cada milésimo vale a vitória</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3">
            Ver Classificação
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-foreground px-8 py-3 bg-transparent"
          >
            Conhecer Times
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <ChevronDown size={32} />
      </div>
    </section>
  )
}
