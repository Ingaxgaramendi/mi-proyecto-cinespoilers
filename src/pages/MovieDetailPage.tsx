import { Link, useParams } from "react-router-dom"

/**
 * MovieDetailPage — Detalle de una película (ruta "/movies/:id").
 *
 * Lee el parámetro dinámico ":id" de la URL con useParams().
 * Con ese id se buscaría la película (aquí simulado con un mock).
 */
export default function MovieDetailPage() {
  // useParams es tipado: definimos la forma de los parámetros esperados.
  const { id } = useParams<{ id: string }>()

  return (
    <section className="py-10">
      <h1 className="text-3xl font-bold tracking-tight">
        Detalle de la película
      </h1>

      <p className="mt-4 text-lg text-muted-foreground">
        Mostrando información de la película con ID:{" "}
        <span className="font-semibold text-foreground">{id}</span>
      </p>

      <Link
        to="/movies"
        className="mt-8 inline-block text-sm text-muted-foreground hover:underline"
      >
        ← Volver al listado
      </Link>
    </section>
  )
}
