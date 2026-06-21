import { Link } from "react-router-dom"
import { Clapperboard, ArrowRight, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import MovieCard from "@/components/MovieCard"
import { MOVIES } from "@/data/movies"
import { PATHS } from "@/routes/paths"

/**
 * HomePage — Página de inicio (ruta "/").
 *
 * Se compone de dos bloques:
 *  1. Hero: presentación + llamada a la acción (CTA).
 *  2. Grid responsive de tarjetas de películas (MovieCard).
 *
 * Los datos vienen del módulo `@/data/movies`, no están "hardcodeados"
 * aquí, lo que mantiene la página limpia y lista para conectar una API.
 */
export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* ===================== HERO ===================== */}
      <section className="flex flex-col items-center gap-6 py-12 text-center">
        <Badge variant="secondary" className="gap-1.5">
          <Sparkles className="size-3.5" />
          Tu próxima película favorita está aquí
        </Badge>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
          Descubre, comenta y revive el mejor{" "}
          <span className="text-primary">cine</span>
        </h1>

        <p className="max-w-xl text-lg text-muted-foreground text-balance">
          Explora un catálogo curado de películas, lee spoilers (si te
          atreves) y guarda tus favoritas. Todo en un solo lugar.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link to={PATHS.movies}>
              Explorar películas
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to={PATHS.movies}>
              <Clapperboard />
              Ver catálogo
            </Link>
          </Button>
        </div>
      </section>

      {/* ===================== GRID DE PELÍCULAS ===================== */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight">
              Películas destacadas
            </h2>
            <p className="text-sm text-muted-foreground">
              Una selección de los títulos más populares del momento.
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="hidden sm:flex">
            <Link to={PATHS.movies}>
              Ver todas
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <Separator />

        {/* Grid responsive: 1 col en móvil, 2 en tablet, 3 en desktop */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MOVIES.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  )
}
