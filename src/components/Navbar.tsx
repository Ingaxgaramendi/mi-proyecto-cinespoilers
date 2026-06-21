import { Link, NavLink } from "react-router-dom"
import { Film } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { PATHS } from "@/routes/paths"

/**
 * Navbar — Barra de navegación superior.
 *
 * - Logo a la izquierda (enlaza al inicio).
 * - Links de navegación con <NavLink>, que aplica un estilo "activo"
 *   automáticamente según la ruta actual.
 * - Usa el componente <Button> de shadcn/ui con `asChild` para que el
 *   estilo de botón envuelva un <Link> de React Router (navegación SPA).
 *
 * `sticky top-0` la mantiene fija arriba; `backdrop-blur` le da el
 * efecto translúcido moderno sobre el fondo oscuro.
 */
const NAV_LINKS = [
  { label: "Inicio", to: PATHS.home },
  { label: "Películas", to: PATHS.movies },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        {/* Logo / marca */}
        <Link to={PATHS.home} className="flex items-center gap-2">
          <Film className="size-5 text-primary" />
          <span className="text-lg font-semibold tracking-tight">
            CineSpoilers
          </span>
        </Link>

        {/* Navegación */}
        <ul className="flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <Button asChild variant="ghost" size="sm">
                <NavLink
                  to={link.to}
                  end={link.to === PATHS.home}
                  className={({ isActive }) =>
                    cn(
                      "text-muted-foreground",
                      isActive && "text-foreground"
                    )
                  }
                >
                  {link.label}
                </NavLink>
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
