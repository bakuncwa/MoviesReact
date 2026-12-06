import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import Layout from './components/Layout'
import Home from './components/Home'
import MovieDetails from './components/MovieDetails'
import NotFound from './components/NotFound'

// React Router in declarative mode: <BrowserRouter> + <Routes>.
// Layout renders the shared <header>, <main> and <footer>; each page renders inside its <Outlet />.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
