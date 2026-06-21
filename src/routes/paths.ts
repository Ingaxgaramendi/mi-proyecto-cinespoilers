/**
 * paths.ts — Fuente única de verdad para las rutas de la app.
 *
 * Centralizar las rutas en constantes evita "magic strings" repartidos
 * por el código. Si una ruta cambia, se edita en un solo lugar.
 * Las rutas con parámetros se exponen como funciones tipadas.
 */
export const PATHS = {
  home: "/",
  movies: "/movies",
  movieDetail: (id: string | number) => `/movies/${id}`,
} as const
