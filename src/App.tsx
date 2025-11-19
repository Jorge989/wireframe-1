import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";

// COMPONENTES GLOBAIS
import Header from "./components/Header";
import Footer from "./components/Footer";

// LAZY LOADING
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contacts"));

export default function App() {
  return (
    <Router>
      <Header />

      <div>
        <Suspense
          fallback={<div className="text-center py-20">Carregando...</div>}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </div>

      <Footer />
    </Router>
  );
}
