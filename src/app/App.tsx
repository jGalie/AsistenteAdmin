import { Hero } from "./components/Hero";
import { AboutMe } from "./components/AboutMe";
import { Experience } from "./components/Experience";
import { Differential } from "./components/Differential";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="landing-root min-h-screen font-['Inter']">
      <Hero />
      <AboutMe />
      <Experience />
      <Differential />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
