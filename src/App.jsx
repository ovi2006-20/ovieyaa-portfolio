import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Expertise from "./pages/Expertise";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Certifications from "./pages/Certifications";
import Contact from "./pages/Contact";
function PlaceholderPage({ title }) {
  return (
    <main className="container" style={{ paddingTop: "160px", minHeight: "100vh" }}>
      <p className="section-label">OVIEYAA AGORAMURTHI</p>
      <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "3rem", marginTop: "20px" }}>
        {title}
      </h1>
      <p style={{ color: "var(--color-grey)", marginTop: "16px" }}>
        This page is currently under construction.
      </p>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/expertise" element={<Expertise />} />
        <Route path="/experience" element={<Experience />} />
       <Route path="/projects" element={<Projects />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;

