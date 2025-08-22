import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award } from "lucide-react"

const standings = [
  {
    position: 1,
    driver: "Max Verstappen",
    team: "Red Bull Racing",
    points: 450,
    icon: Trophy,
    color: "text-yellow-500",
  },
  { position: 2, driver: "Lewis Hamilton", team: "Mercedes AMG", points: 380, icon: Medal, color: "text-gray-400" },
  { position: 3, driver: "Charles Leclerc", team: "Ferrari", points: 365, icon: Award, color: "text-amber-600" },
  { position: 4, driver: "Lando Norris", team: "McLaren", points: 320, icon: null, color: "text-foreground" },
  { position: 5, driver: "Pierre Gasly", team: "Alpine", points: 285, icon: null, color: "text-foreground" },
  { position: 6, driver: "Fernando Alonso", team: "Aston Martin", points: 260, icon: null, color: "text-foreground" },
  { position: 7, driver: "George Russell", team: "Mercedes AMG", points: 240, icon: null, color: "text-foreground" },
  { position: 8, driver: "Carlos Sainz", team: "Ferrari", points: 220, icon: null, color: "text-foreground" },
]

const recentRaces = [
  { race: "GP do Brasil", winner: "Max Verstappen", date: "2024-11-03" },
  { race: "GP do México", winner: "Lewis Hamilton", date: "2024-10-27" },
  { race: "GP dos EUA", winner: "Charles Leclerc", date: "2024-10-20" },
]

export function ChampionshipSection() {
  return (
    <section id="campeonato" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Classificação do Campeonato</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Acompanhe a classificação atual dos pilotos e os resultados das últimas corridas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Standings Table */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-primary" />
                  Classificação dos Pilotos
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="text-left p-4 font-semibold">Pos</th>
                        <th className="text-left p-4 font-semibold">Piloto</th>
                        <th className="text-left p-4 font-semibold">Equipe</th>
                        <th className="text-right p-4 font-semibold">Pontos</th>
                      </tr>
                    </thead>
                    <tbody>
                      {standings.map((driver, index) => (
                        <tr key={index} className="border-t border-border hover:bg-muted/30 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-lg">{driver.position}</span>
                              {driver.icon && <driver.icon className={`w-5 h-5 ${driver.color}`} />}
                            </div>
                          </td>
                          <td className="p-4 font-semibold">{driver.driver}</td>
                          <td className="p-4 text-muted-foreground">{driver.team}</td>
                          <td className="p-4 text-right">
                            <Badge variant="secondary" className="font-bold">
                              {driver.points}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Races */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-6 h-6 text-accent" />
                  Últimas Corridas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentRaces.map((race, index) => (
                  <div key={index} className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold text-card-foreground mb-1">{race.race}</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      {new Date(race.date).toLocaleDateString("pt-BR")}
                    </p>
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-primary" />
                      <span className="font-medium text-sm">{race.winner}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
