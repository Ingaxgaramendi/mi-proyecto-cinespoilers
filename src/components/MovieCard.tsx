import { Link } from "react-router-dom"
import { Star } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PATHS } from "@/routes/paths"
import type { Movie } from "@/data/movies"

/**
 * MovieCard — Tarjeta reutilizable de una película.
 *
 * Recibe una `Movie` por props (componente "tonto"/presentacional): no
 * conoce de dónde vienen los datos, solo los muestra. Esto lo hace
 * reutilizable en la Home, en /movies o en cualquier listado futuro.
 *
 * Compone varios primitivos de shadcn/ui: Card, Badge y Button.
 */
interface MovieCardProps {
  movie: Movie
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <Card className="group gap-0 pt-0 transition-colors hover:ring-foreground/20">
      {/* Póster con badge de rating superpuesto */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={movie.poster}
          alt={`Póster de ${movie.title}`}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <Badge className="absolute top-2 right-2 gap-1 bg-background/80 text-foreground backdrop-blur">
          <Star className="size-3 fill-yellow-400 text-yellow-400" />
          {movie.rating.toFixed(1)}
        </Badge>
      </div>

      <CardHeader className="pt-4">
        <CardTitle className="text-base">
          {movie.title}{" "}
          <span className="text-muted-foreground">({movie.year})</span>
        </CardTitle>
        <CardDescription className="line-clamp-2">
          {movie.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-3">
        <div className="flex flex-wrap gap-1.5">
          {movie.genres.map((genre) => (
            <Badge key={genre} variant="outline">
              {genre}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="mt-4 pt-4">
        <Button asChild variant="outline" size="sm" className="w-full">
          <Link to={PATHS.movieDetail(movie.id)}>Ver detalle</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
