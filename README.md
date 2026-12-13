# MoviesReact

Reelbox's public movie site: browse the catalog and open a movie's details. Built with React, TypeScript and Vite, styled with Tailwind CSS, and routed with React Router (declarative mode). Movie data comes from [MoviesAPI](https://github.com/bakuncwa/MoviesAPI). The movies themselves are managed in Reelbox Studio ([MoviesAdmin](https://github.com/bakuncwa/MoviesAdmin)).

## Stack

| Concern | Choice |
|---|---|
| Build / dev server | Vite (`npm run dev` on http://localhost:5173) |
| UI | React 19 + TypeScript |
| CSS framework | Tailwind CSS v4 (`@tailwindcss/vite`), with the Reelbox palette defined as theme tokens in `src/index.css` |
| Routing | React Router, declarative mode (`<BrowserRouter>` / `<Routes>` / `<Route>`) |
| Font | Outfit (Google Fonts) |
| Lint | oxlint (`npm run lint`) |

## Routes

| Path | Component | What it shows |
|---|---|---|
| `/` | `Home` | Calls `GET /api/movies` and loops over the result as a grid of `MovieCard`s (poster, rating badge, year, runtime, genre, review average). Each card is a `<Link>` to the movie's details |
| `/movies/:id` | `MovieDetails` | Reads `:id` with `useParams()`, calls `GET /api/movies/{id}` via `getMovie(id)`, and shows the poster, details (rating, runtime, genre, director, studio, trailer) and the published critic reviews, each with the critic's name, star rating and date |
| `*` | `NotFound` | 404 page |

Every route renders inside `Layout`, which provides the shared `<header>` (logo linking home), `<main>` and `<footer>`.

## Project structure

```
src/
  main.tsx              Router setup (declarative mode)
  index.css             Tailwind import + Reelbox colors (light and dark) and font
  api.ts                API base URL and fetch helpers (getMovies, getMovie)
  types.ts              TypeScript types matching the MoviesAPI DTOs
  format.ts             Display helpers (release year, runtime)
  components/
    Layout.tsx          <header>, <main> with <Outlet />, <footer>
    Logo.tsx            Film-badge mark + wordmark
    Home.tsx            Movie list
    MovieCard.tsx       One movie in the list
    MovieDetails.tsx    Movie detail page
    NotFound.tsx        404 page
```

## Running locally

1. Start MoviesAPI (and its database) so it answers at https://localhost:7017:
   `dotnet run --project MoviesAPI --launch-profile https`
2. In this folder:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:5173.

The API URL comes from `VITE_API_BASE_URL`: `.env.development` points at `https://localhost:7017`, and `.env.production` (used by `npm run build`) points at the Azure API, `https://reelbox-api-0350f5.azurewebsites.net`.

## CORS

The site and the API run on different origins, so MoviesAPI enables CORS for this app. Its `Program.cs` registers a `ReactApp` policy that allows `GET` from the origins listed under `Cors:AllowedOrigins` in its `appsettings.json` (`http://localhost:5173` by default). When this site is deployed, add its URL there, or set it as the `Cors__AllowedOrigins__0` app setting on Azure.
