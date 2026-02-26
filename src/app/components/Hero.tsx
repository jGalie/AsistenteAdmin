import { Mail, ChevronDown, Briefcase } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 md:px-8 py-16 overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-[var(--rose-100)] rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[var(--gold-100)] rounded-full blur-3xl opacity-30 translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        <div className="flex flex-col text-center lg:text-left">
          {/* Jerarquía: H1 (identidad) → H2 (propuesta) → subtítulo → CTAs */}
          <div className="space-y-6">
            <h1 className="font-['Playfair_Display'] font-semibold text-[var(--foreground)] leading-[1.1] tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              Julieta Gauna
            </h1>
            <h2 className="font-['Playfair_Display'] text-[var(--foreground)] leading-tight text-xl sm:text-2xl md:text-3xl lg:text-4xl max-w-xl mx-auto lg:mx-0">
              Asistencia Administrativa con Experiencia en el Mundo Nails
            </h2>
            <p className="font-['Inter'] font-normal text-[var(--muted-foreground)] text-base md:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Organización de agendas, atención personalizada y conocimiento técnico en servicios de uñas.
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="https://wa.me/543795031464"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[var(--primary)] text-white rounded-[12px] font-['Inter'] font-medium transition-all duration-[280ms] ease-out hover:bg-[var(--gold-300)] hover:shadow-lg hover:scale-[1.02] flex items-center justify-center gap-2 animate-radius"
            >
              <Mail className="w-5 h-5" />
              Contactarme
            </a>
            <button
              onClick={() => scrollToSection('experience')}
              className="px-8 py-4 bg-white text-[var(--primary)] border-2 border-[var(--primary)] rounded-[12px] font-['Inter'] font-medium transition-all duration-[280ms] ease-out hover:bg-[var(--rose-50)] hover:shadow-lg hover:scale-[1.02] flex items-center justify-center gap-2 animate-radius"
            >
              <Briefcase className="w-5 h-5" />
              Ver experiencia
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-[12px] overflow-hidden shadow-2xl animate-radius">
            <ImageWithFallback
              src="/hero.png"
              alt="Candidata administrativa - buena presencia y estilo profesional"
              className="w-full h-auto object-cover min-h-[320px] md:min-h-[420px]"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-[var(--gold-200)] rounded-[12px] opacity-50 -z-10" />
          <div className="absolute -top-8 -right-8 w-24 h-24 bg-[var(--rose-powder-soft)] rounded-[12px] opacity-50 -z-10" />
        </div>
      </div>

      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer bg-white rounded-full p-3 shadow-lg hover:bg-[var(--rose-50)] transition-colors"
        aria-label="Bajar"
      >
        <ChevronDown className="w-6 h-6 text-[var(--primary)]" />
      </button>
    </section>
  );
}
