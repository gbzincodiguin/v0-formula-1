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
  title: "Di rangel ultrapassando em Imola",
  description: "Di rangel ultrapassando em Imola",
  videoUrl: "/videos/dirangel.mp4",
  duration: "0:30",
  date: "2024-11-15", // formato ISO é mais confiável se for manipular data
  type: "local"
},
    {
      id: 2,
      title: "ultrapassagem de heitor monaco",
      description: "Ultrapassagem de heitor monaco com sua visa cash",
      videoUrl: "/videos/heitormonaco.mp4",
      duration: "0:20",
      date: "14 Nov 2024",
      type: "local",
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
      <div className="container px-4 mx-auto">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-white">Melhores Momentos</h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-300">
            Reviva os momentos mais emocionantes da temporada de Fórmula 1
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden bg-black rounded-lg shadow-2xl">
            <button
              onClick={prevVideo}
              className="absolute z-10 p-3 text-white transition-all duration-200 transform -translate-y-1/2 bg-gray-600 rounded-full left-4 top-1/2 hover:bg-gray-500 opacity-80 hover:opacity-100"
              aria-label="Vídeo anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextVideo}
              className="absolute z-10 p-3 text-white transition-all duration-200 transform -translate-y-1/2 bg-gray-600 rounded-full right-4 top-1/2 hover:bg-gray-500 opacity-80 hover:opacity-100"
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
                  className="object-cover w-full h-full"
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
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="mb-2 text-2xl font-bold text-white">{highlights[currentVideo].title}</h3>
                  <p className="mb-4 text-gray-300">{highlights[currentVideo].description}</p>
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
