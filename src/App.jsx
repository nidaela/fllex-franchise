import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContextProvider";
import SiteLayout from "./layouts/SiteLayout";

// Páginas (ajusta imports a tus rutas reales)
import GetMobiLandingRestyled from "./features/landing/GetMobiLandingRestyled";
import GetMobiLockingSolutionPreview from "./features/homepage/GetMobiLockingSolutionPreview";
import Revenues from "./pages/Revenues";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Lead from "./pages/Lead";
import Pricing from "./pages/Pricing";
import Solutions from "./pages/Solutions";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SiteLayout />}>
            <Route index element={<GetMobiLandingRestyled />} />
            <Route path="locking-solution" element={<GetMobiLockingSolutionPreview />} />
            <Route path="revenues" element={<Revenues />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="lead-form" element={<Lead />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="solutions" element={<Solutions />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
