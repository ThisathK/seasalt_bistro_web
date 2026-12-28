import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LanguageProvider } from './i18n/LanguageContext';
import Gallery from './pages/Gallery/Gallery';
import Home from './pages/Home/Home';
import Menu from './pages/Menu/Menu';
import NotFound from './pages/NotFound/NotFound';
import Reservations from './pages/Reservations/Reservations';

/**
 * The whole site minus the router. The browser wraps it in a BrowserRouter
 * (main.tsx); the prerender step wraps it in a StaticRouter (entry-server.tsx).
 */
export default function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<Menu />} />
          <Route path="reservations" element={<Reservations />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </LanguageProvider>
  );
}
