import { Hero } from "./components/Hero";
import { AboutMe } from "./components/AboutMe";
import { Experience } from "./components/Experience";
import { Differential } from "./components/Differential";
import { Education } from "./components/Education";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="landing-root min-h-screen font-['Inter']">
      <Hero />
      <AboutMe />
      <Experience />
      <Skills />
      <Differential />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}
