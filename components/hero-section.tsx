import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section id="inicio" className="relative flex items-center justify-center min-h-screen overflow-hidden">
      {/* Background com efeito parallax */}
      <div
        className="absolute inset-0 parallax-bg"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url('/f1-sunset-race.png')`,
        }}
      />

      <div className="absolute top-1/2 left-0 w-2 h-0.5 bg-accent race-line opacity-60" />

      <div className="relative z-10 max-w-4xl px-4 mx-auto text-center text-white">
        <div className="mb-8">
          <div className="flex items-center justify-center mx-auto mb-6" style={{ width: "400px", height: "auto" }}>
            <img src="/liga-ccm-logo.png" alt="Liga CCM Logo" className="object-contain w-full h-auto" />
          </div>

          <h1
            className="mb-4 text-5xl font-bold md:text-7xl"
            style={{ fontFamily: "Raceline, var(--font-orbitron), Orbitron, monospace" }}
          >
            BEM VINDOS PILOTOS
          </h1>
          <p className="mb-2 text-xl font-light md:text-2xl">A LIGA CCM DE AUTOMOBILISMO VIRTUAL</p>
          <p className="mb-8 text-lg md:text-xl">Onde cada milésimo vale a vitória</p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          {/* BOTÃO VER CLASSIFICAÇÃO */}
          <Link href="#classificacao" scroll={true}>
            <Button size="lg" className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground">
              Ver Classificação
            </Button>
          </Link>

          {/* BOTÃO CONHECER TIMES */}
          <Link href="#times" scroll={true}>
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-3 text-white bg-transparent border-white hover:bg-white hover:text-foreground"
            >
              Conhecer Times
            </Button>
          </Link>
        </div>
      </div>

      {/* Indicador para rolagem */}
      <div className="absolute text-white transform -translate-x-1/2 bottom-8 left-1/2 animate-bounce">
        <ChevronDown size={32} />
      </div>
    </section>
  )
}
