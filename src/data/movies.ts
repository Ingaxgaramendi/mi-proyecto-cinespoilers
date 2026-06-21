/**
 * movies.ts — Fuente de datos (mock) de películas.
 *
 * Centralizar los datos y su tipo en un solo módulo prepara el proyecto
 * para crecer: el día de mañana este archivo se reemplaza por una
 * llamada a una API (fetch / React Query) y los componentes que consumen
 * `Movie[]` no cambian. Esto es "separación de datos y presentación".
 */
export interface Movie {
  id: number
  title: string
  year: number
  rating: number
  genres: string[]
  description: string
  /** URL del póster. Usamos placeholders para el mock. */
  poster: string
}

export const MOVIES: Movie[] = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    genres: ["Sci-Fi", "Thriller"],
    description:
      "Un ladrón que roba secretos a través de los sueños recibe la tarea inversa: implantar una idea.",
    poster: "https://picsum.photos/seed/inception/600/900",
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    rating: 8.7,
    genres: ["Sci-Fi", "Drama"],
    description:
      "Un grupo de exploradores viaja a través de un agujero de gusano para salvar a la humanidad.",
    poster: "https://picsum.photos/seed/interstellar/600/900",
  },
  {
    id: 3,
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    genres: ["Sci-Fi", "Action"],
    description:
      "Un hacker descubre que la realidad es una simulación y se une a la rebelión contra las máquinas.",
    poster: "https://picsum.photos/seed/matrix/600/900",
  },
  {
    id: 4,
    title: "Parasite",
    year: 2019,
    rating: 8.5,
    genres: ["Drama", "Thriller"],
    description:
      "Una familia pobre se infiltra poco a poco en la vida de una familia adinerada.",
    poster: "https://picsum.photos/seed/parasite/600/900",
  },
  {
    id: 5,
    title: "Blade Runner 2049",
    year: 2017,
    rating: 8.0,
    genres: ["Sci-Fi", "Mystery"],
    description:
      "Un nuevo blade runner descubre un secreto enterrado capaz de hundir lo que queda de la sociedad.",
    poster: "https://picsum.photos/seed/bladerunner/600/900",
  },
  {
    id: 6,
    title: "Dune",
    year: 2021,
    rating: 8.0,
    genres: ["Sci-Fi", "Adventure"],
    description:
      "El joven Paul Atreides debe viajar al planeta más peligroso del universo para proteger a su familia.",
    poster: "https://picsum.photos/seed/dune/600/900",
  },
]
