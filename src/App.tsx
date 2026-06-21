import AppRouter from "@/routes/AppRouter"

/**
 * App — Componente raíz.
 *
 * Su única responsabilidad es montar el enrutador. Toda la lógica de
 * rutas vive en src/routes/, manteniendo este archivo limpio.
 */
function App() {
  return <AppRouter />
}

export default App
