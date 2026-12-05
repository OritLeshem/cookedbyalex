import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import About from './pages/About';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Home from './pages/Home';
import LegalPage from './pages/Legal';
import MenuDetail from './pages/MenuDetail';
import Menus from './pages/Menus';
import NotFound from './pages/NotFound';
import Services from './pages/Services';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <ScrollToTop />
      <Box
        component="a"
        href="#main"
        sx={{
          position: 'absolute',
          left: '-9999px',
          top: 0,
          zIndex: 2000,
          p: 2,
          backgroundColor: 'background.paper',
          color: 'text.primary',
          textDecoration: 'underline',
          '&:focus': { left: 8, top: 8 },
        }}
      >
        Skip to content
      </Box>
      <SiteHeader />
      <Box component="main" id="main" tabIndex={-1} sx={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/menus" element={<Menus />} />
          <Route path="/menus/:slug" element={<MenuDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* One page, three old addresses — so nothing anyone saved breaks. */}
          <Route path="/privacy" element={<LegalPage />} />
          <Route path="/terms" element={<LegalPage />} />
          <Route path="/accessibility" element={<LegalPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Box>
      <SiteFooter />
    </Box>
  );
}
