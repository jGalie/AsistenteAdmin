import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { AboutMe } from './components/AboutMe';
import { Differential } from './components/Differential';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="landing-root min-h-screen font-['Inter']">
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Hero />
        <Skills />
        <Experience />
        <AboutMe />
        <Differential />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
