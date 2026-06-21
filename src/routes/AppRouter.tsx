import { createBrowserRouter, RouterProvider } from "react-router-dom"

import MainLayout from "@/layouts/MainLayout"
import HomePage from "@/pages/HomePage"
import MoviesPage from "@/pages/MoviesPage"
import MovieDetailPage from "@/pages/MovieDetailPage"
import NotFoundPage from "@/pages/NotFoundPage"

/**
 * AppRouter — Configuración central del enrutador.
 *
 * Usamos createBrowserRouter (API de datos de React Router v6.4+),
 * la forma recomendada y escalable: permite loaders, actions y
 * rutas anidadas más adelante sin reescribir la estructura.
 *
 * MainLayout es la ruta padre: envuelve a todas las hijas y renderiza
 * lo común (Navbar, Footer) más un <Outlet /> donde aparece cada página.
 */
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "movies", element: <MoviesPage /> },
      { path: "movies/:id", element: <MovieDetailPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}
