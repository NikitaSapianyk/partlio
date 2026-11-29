import { useReveal, useSmoothAnchors } from "./hooks";
import About from "./components/About";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import StoneHero from "./components/StoneHero";
import "./stone.css";

export default function App() {
  useSmoothAnchors();
  useReveal();

  return (
    <>
      <Header />

      {/* Камень закреплён сверху (sticky), остальной сайт наезжает на него как штора */}
      <StoneHero />

      <div className="stone-curtain" id="curtain">
        <div className="rays" aria-hidden="true"></div>
        <main>
          <About />
          <Skills />
          <Projects />
          <Certificates />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
