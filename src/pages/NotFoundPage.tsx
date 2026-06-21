import { Link } from "react-router-dom"

/**
 * NotFoundPage — Página 404 (ruta comodín "*").
 *
 * Se renderiza cuando ninguna ruta coincide con la URL actual.
 * Es una buena práctica para no dejar al usuario en pantalla vacía.
 */
export default function NotFoundPage() {
  return (
    <section className="py-16 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        La página que buscas no existe.
      </p>

      <Link
        to="/"
        className="mt-8 inline-block text-sm text-muted-foreground hover:underline"
      >
        ← Volver al inicio
      </Link>
    </section>
  )
}
