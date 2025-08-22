import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Users, Zap, Target } from "lucide-react"

const features = [
  {
    icon: Trophy,
    title: "Competição de Elite",
    description: "Os melhores pilotos virtuais competindo em pistas icônicas da Fórmula 1.",
  },
  {
    icon: Users,
    title: "Comunidade Ativa",
    description: "Uma comunidade apaixonada por automobilismo virtual e competição limpa.",
  },
  {
    icon: Zap,
    title: "Ação Intensa",
    description: "Corridas emocionantes com ultrapassagens espetaculares e estratégias únicas.",
  },
  {
    icon: Target,
    title: "Precisão Técnica",
    description: "Cada detalhe importa: setup, estratégia e habilidade fazem a diferença.",
  },
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Sobre a Liga CCM</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A Liga CCM é a principal liga de automobilismo virtual, onde pilotos de todo o Brasil competem em corridas emocionantes que replicam a intensidade e a precisão da Fórmula 1 real.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
