import { Link } from "react-router-dom"

/**
 * MoviesPage — Listado de películas (ruta "/movies").
 *
 * Muestra el catálogo. Cada película enlaza a su ruta de detalle
 * "/movies/:id". Los datos están simulados (mock); en un proyecto
 * real vendrían de una API o de un store.
 */

interface Movie {
  id: number
  title: string
  year: number
}

const MOVIES: Movie[] = [
  { id: 1, title: "Inception", year: 2010 },
  { id: 2, title: "Interstellar", year: 2014 },
  { id: 3, title: "The Matrix", year: 1999 },
]

export default function MoviesPage() {
  return (
    <section className="py-10">
      <h1 className="text-3xl font-bold tracking-tight">Películas</h1>

      <ul className="mt-8 space-y-3">
        {MOVIES.map((movie) => (
          <li key={movie.id}>
            <Link
              to={`/movies/${movie.id}`}
              className="flex items-center justify-between rounded-md border border-border px-4 py-3 transition hover:bg-accent"
            >
              <span className="font-medium">{movie.title}</span>
              <span className="text-sm text-muted-foreground">{movie.year}</span>
            </Link>
          </li>
        ))}
      </ul>

      <Link
        to="/"
        className="mt-8 inline-block text-sm text-muted-foreground hover:underline"
      >
        ← Volver al inicio
      </Link>
    </section>
  )
}
