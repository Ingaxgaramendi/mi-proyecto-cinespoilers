import { Outlet } from "react-router-dom"

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

/**
 * MainLayout — Estructura visual común a toda la aplicación.
 *
 * Patrón de "layout route" de React Router: este componente se monta
 * una sola vez y mantiene Navbar y Footer persistentes mientras el
 * <Outlet /> intercambia la página de la ruta activa.
 *
 * - `flex min-h-screen flex-col`: ocupa toda la altura de la ventana y
 *   apila Navbar / contenido / Footer en columna.
 * - `flex-1` en <main>: el contenido crece y empuja el Footer abajo,
 *   logrando el clásico "sticky footer" sin posiciones absolutas.
 */
export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-6 py-10">
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  )
}
