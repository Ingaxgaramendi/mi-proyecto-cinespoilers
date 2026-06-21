# 🎬 CineSpoilers -Rivera Anderson

> Descubre, comenta y revive el mejor cine. Aplicación web SPA construida con **React + TypeScript**, enrutada con **React Router** y diseñada con **shadcn/ui** en un elegante tema oscuro.

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/shadcn/ui-000000?logo=shadcnui&logoColor=white" alt="shadcn/ui" />
</p>

---

## ✨ Características

- ⚡ **SPA con React Router** — navegación instantánea sin recargar la página.
- 🎨 **Diseño oscuro, minimalista y profesional** con componentes de shadcn/ui.
- 🧱 **Layout reutilizable** (Navbar + Footer persistentes con `<Outlet />`).
- 🦸 **Hero Section moderna** con llamada a la acción (CTA).
- 🃏 **Grid responsive** de tarjetas de películas (1 / 2 / 3 columnas).
- 🧩 **Arquitectura escalable** — datos separados de la presentación, lista para conectar una API.

---

## 🛠️ Stack tecnológico

| Tecnología        | Uso                                          |
| ----------------- | -------------------------------------------- |
| **React 19**      | Librería de UI                               |
| **TypeScript**    | Tipado estático                              |
| **Vite**          | Bundler y servidor de desarrollo             |
| **React Router**  | Enrutado SPA                                 |
| **TailwindCSS 4** | Estilos utilitarios                          |
| **shadcn/ui**     | Componentes (Card, Button, Badge, Separator) |
| **lucide-react**  | Iconografía                                  |

---

## 📁 Estructura del proyecto

```
src/
├── components/         # Componentes reutilizables
│   ├── ui/             # Primitivos de shadcn/ui (button, card, badge, separator)
│   ├── Navbar.tsx      # Barra de navegación
│   ├── Footer.tsx      # Pie de página
│   └── MovieCard.tsx   # Tarjeta de película reutilizable
├── data/
│   └── movies.ts       # Datos mock tipados (interface Movie)
├── layouts/
│   └── MainLayout.tsx  # Layout principal (Navbar + Outlet + Footer)
├── pages/              # Páginas / vistas
│   ├── HomePage.tsx        # Ruta "/"
│   ├── MoviesPage.tsx      # Ruta "/movies"
│   ├── MovieDetailPage.tsx # Ruta "/movies/:id"
│   └── NotFoundPage.tsx    # Ruta "*" (404)
├── routes/
│   ├── AppRouter.tsx   # Configuración central de rutas
│   └── paths.ts        # Constantes de rutas (fuente única de verdad)
└── App.tsx             # Monta el router
```

---

## 🗺️ Rutas

| Ruta          | Página          | Descripción                         |
| ------------- | --------------- | ----------------------------------- |
| `/`           | HomePage        | Inicio con Hero y grid de películas |
| `/movies`     | MoviesPage      | Catálogo de películas               |
| `/movies/:id` | MovieDetailPage | Detalle de una película             |
| `*`           | NotFoundPage    | Página 404                          |

---

## 📸 Capturas

### 🚀 Inicio en ejecución

Vista de la aplicación corriendo en el navegador.

![Inicio](./capturas/inicio.png)

### 🧱 Layout principal

MainLayout con Navbar superior y Footer persistentes, integrando el `<Outlet />` de React Router.

![Layout](./capturas/layout.png)

### 🗺️ Rutas funcionando

Navegación entre las distintas rutas de la aplicación (`/`, `/movies`, `/movies/:id`).

![Rutas](./capturas/rutas.png)

### ⚙️ Configuración de rutas

Configuración de React Router con `createBrowserRouter` y una estructura escalable.

![Configuración de rutas](./capturas/configuracionderutas.png)

### 🏠 Página de inicio (Home)

Hero moderna con CTA y grid responsive de tarjetas de películas usando shadcn/ui.

![Homepage](./capturas/homepage.png)

---

## 🚀 Cómo ejecutar el proyecto

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar el servidor de desarrollo
npm run dev

# 3. Abrir en el navegador
# http://localhost:5173
```

### Otros comandos

```bash
npm run build     # Compila para producción
npm run preview   # Previsualiza el build de producción
npm run lint      # Ejecuta ESLint
```

---

## 👤 Autor

**Anderson Rivera**
Proyecto académico — TECSUP

---

<p align="center">Hecho con ❤️ y mucho ☕</p>
