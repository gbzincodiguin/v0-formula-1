"use client"

import { useState, useEffect } from "react"
import { Calendar, Clock, ChevronLeft, ChevronRight } from "lucide-react"

export function HighlightsSection() {
  const [currentVideo, setCurrentVideo] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const highlights = [
    {
      id: 1,
      title: "Ultrapassagem Épica de Hamilton",
      description: "Lewis Hamilton executa uma manobra incrível na curva 3",
      videoUrl: "/videos/highlight-1.mp4",
      duration: "2:15",
      date: "15 Nov 2024",
      type: "local",
    },
    {
      id: 2,
      title: "Pole Position de Verstappen",
      description: "Max Verstappen conquista a pole com tempo recorde",
      videoUrl: "/videos/highlight-2.mp4",
      duration: "1:45",
      date: "14 Nov 2024",
      type: "local",
    },
    {
      id: 3,
      title: "Pit Stop Perfeito da Ferrari",
      description: "Equipe Ferrari executa pit stop em tempo recorde",
      videoUrl: "/videos/highlight-3.mp4",
      duration: "0:30",
      date: "15 Nov 2024",
      type: "local",
    },
    {
      id: 4,
      title: "Batalha Roda a Roda",
      description: "Disputa intensa entre Leclerc e Russell",
      videoUrl: "/videos/highlight-4.mp4",
      duration: "3:20",
      date: "15 Nov 2024",
      type: "local",
    },
    {
      id: 5,
      title: "Momento Especial da F1",
      description: "Vídeo destacado da temporada atual",
      videoUrl: "https://www.youtube.com/embed/iDa7j8LPJfg",
      duration: "N/A",
      date: "16 Nov 2024",
      type: "youtube",
    },
  ]

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentVideo((prev) => (prev + 1) % highlights.length)
      }, 10000)
      return () => clearInterval(interval)
    }
  }, [isPlaying, highlights.length])

  const nextVideo = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentVideo((prev) => (prev + 1) % highlights.length)
      setIsTransitioning(false)
    }, 150)
  }

  const prevVideo = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentVideo((prev) => (prev - 1 + highlights.length) % highlights.length)
      setIsTransitioning(false)
    }, 150)
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <section id="highlights" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Melhores Momentos</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Reviva os momentos mais emocionantes da temporada de Fórmula 1
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-black rounded-lg overflow-hidden shadow-2xl relative">
            <button
              onClick={prevVideo}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-gray-600 hover:bg-gray-500 text-white p-3 rounded-full transition-all duration-200 opacity-80 hover:opacity-100"
              aria-label="Vídeo anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextVideo}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-gray-600 hover:bg-gray-500 text-white p-3 rounded-full transition-all duration-200 opacity-80 hover:opacity-100"
              aria-label="Próximo vídeo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div
              className={`aspect-video relative transition-opacity duration-300 ${isTransitioning ? "opacity-50" : "opacity-100"}`}
            >
              {highlights[currentVideo].type === "youtube" ? (
                <iframe
                  key={highlights[currentVideo].videoUrl}
                  className="w-full h-full"
                  src={highlights[currentVideo].videoUrl}
                  title={highlights[currentVideo].title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  key={highlights[currentVideo].videoUrl}
                  className="w-full h-full object-cover"
                  controls
                  onEnded={nextVideo}
                >
                  <source src={highlights[currentVideo].videoUrl} type="video/mp4" />
                  Seu navegador não suporta o elemento de vídeo.
                </video>
              )}
            </div>

            {/* Video Info */}
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{highlights[currentVideo].title}</h3>
                  <p className="text-gray-300 mb-4">{highlights[currentVideo].description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {highlights[currentVideo].duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {highlights[currentVideo].date}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
