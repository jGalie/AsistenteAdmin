import { Mail, ChevronDown, Briefcase } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 md:px-8 py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        <div className="flex flex-col text-center lg:text-left animate-fade-in">
          <div className="space-y-6">
            <h1 className="font-['Poppins'] font-semibold text-white leading-[1.1] tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-[64px]">
              Julieta I. Gauna
            </h1>
            <h2 className="font-['Inter'] text-[#CFDFEA] leading-tight text-xl sm:text-2xl md:text-3xl lg:text-4xl max-w-xl mx-auto lg:mx-0 font-medium">
              E-commerce · UX/UI · Frontend · Análisis de Datos
            </h2>
            <p className="font-['Inter'] font-normal text-[#CFDFEA] text-base md:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed opacity-95">
              Gestión y optimización de plataformas digitales, análisis de datos y desarrollo de experiencias web centradas en el usuario.
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={() => scrollToSection('experience')}
              className="btn-primary-landing px-8 py-4 text-[var(--ocean-deep)] font-['Inter'] font-semibold rounded-xl flex items-center justify-center gap-2"
            >
              <Briefcase className="w-5 h-5" />
              Ver experiencia
            </button>
            <a
              href="https://wa.me/543795031464"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-transparent text-white border-2 border-white/40 rounded-xl font-['Inter'] font-medium transition-all duration-[280ms] ease-out hover:bg-white/10 hover:border-white/60 flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Contactar
            </a>
          </div>
        </div>

        <div className="relative animate-fade-in-delay">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <ImageWithFallback
              src="/hero-julieta.png"
              alt="Julieta I. Gauna — perfil digital e-commerce, UX/UI y análisis de datos"
              className="block w-full aspect-[795/1024] object-cover object-center min-h-[320px] md:min-h-[420px]"
            />
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-3 hover:bg-white/20 transition-colors duration-200"
        aria-label="Bajar"
      >
        <ChevronDown className="w-6 h-6 text-white" />
      </button>
    </section>
  );
}
