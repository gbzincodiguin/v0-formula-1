import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const teams = [
  {
    name: "Red Bull Racing",
    driver: "Max Verstappen",
    points: 450,
    wins: 12,
    logo: "/red-bull-racing-f1-logo.png",
    color: "bg-blue-600",
  },
  {
    name: "Mercedes AMG",
    driver: "Lewis Hamilton",
    points: 380,
    wins: 8,
    logo: "/mercedes-amg-f1-logo.png",
    color: "bg-gray-800",
  },
  {
    name: "Ferrari",
    driver: "Charles Leclerc",
    points: 365,
    wins: 7,
    logo: "/ferrari-f1-logo.png",
    color: "bg-red-600",
  },
  {
    name: "McLaren",
    driver: "Lando Norris",
    points: 320,
    wins: 5,
    logo: "/mclaren-f1-logo.png",
    color: "bg-orange-500",
  },
  {
    name: "Alpine",
    driver: "Pierre Gasly",
    points: 285,
    wins: 3,
    logo: "/alpine-f1-logo.png",
    color: "bg-pink-500",
  },
  {
    name: "Aston Martin",
    driver: "Fernando Alonso",
    points: 260,
    wins: 2,
    logo: "/aston-martin-f1-logo.png",
    color: "bg-green-600",
  },
]

export function TeamsSection()
 {
  return (
    <section id="times" className="py-20">
      <div className="container px-4 mx-auto">
        <div className="mb-16 text-center">
          <h2 className="mb-6 text-4xl font-bold md:text-5xl text-foreground">Times e Pilotos</h2>
          <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
            Conheça as equipes que competem na Liga CCM e seus pilotos principais.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {teams.map((team, index) => (
            <Card key={index} className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardHeader className="pb-4 text-center">
                <div className="relative">
                  <div
                    className={`w-20 h-20 mx-auto mb-4 ${team.color} rounded-full flex items-center justify-center shadow-lg`}
                  >
                    <img
                      src={team.logo || "/placeholder.svg"}
                      alt={`${team.name} logo`}
                      className="object-contain w-12 h-12"
                    />
                  </div>
                  <Badge variant="secondary" className="absolute -top-2 -right-2">
                    #{index + 1}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-card-foreground">{team.name}</CardTitle>
                <p className="font-medium text-muted-foreground">{team.driver}</p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 rounded-lg bg-muted/50">
                    <div className="text-2xl font-bold text-primary">{team.points}</div>
                    <div className="text-sm text-muted-foreground">Pontos</div>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50">
                    <div className="text-2xl font-bold text-accent">{team.wins}</div>
                    <div className="text-sm text-muted-foreground">Vitórias</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
