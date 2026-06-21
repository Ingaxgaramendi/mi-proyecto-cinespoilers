import { Heart } from "lucide-react"

/**
 * Footer — Pie de página minimalista.
 *
 * Muestra el copyright dinámico (año actual) y un pequeño crédito.
 * `mt-auto` (combinado con el flex column del layout) lo empuja
 * siempre al fondo, aunque la página tenga poco contenido.
 */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <p className="text-sm text-muted-foreground">
          © {year} CineSpoilers. Todos los derechos reservados.
        </p>

        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          Hecho con
          <Heart className="size-4 text-primary" />
          por Anderson
        </p>
      </div>
    </footer>
  )
}
