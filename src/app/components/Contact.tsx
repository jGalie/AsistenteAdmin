import { Send, Mail, Phone } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <ScrollReveal>
          <div className="inline-block px-4 py-2 chip-skill mb-6">
            <p className="text-sm font-['Inter'] font-medium">Contacto</p>
          </div>

          <h2 className="font-['Poppins'] text-3xl md:text-4xl lg:text-[36px] text-white mb-4 leading-tight font-semibold">
            Interesada en aportar organización, análisis de datos y gestión operativa en entornos de e-commerce.
          </h2>

          <p className="font-['Inter'] text-lg text-[#D1E7E3] mb-4 max-w-2xl mx-auto">
            Cuento con experiencia trabajando con herramientas digitales, análisis de información y desarrollo de soluciones web orientadas a mejorar plataformas online y procesos digitales.
          </p>

          <p className="font-['Inter'] text-lg text-[#D1E7E3] mb-10 max-w-2xl mx-auto">
            Disponible para contribuir con responsabilidad, aprendizaje constante y trabajo en equipo.
          </p>
        </ScrollReveal>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-10">
          <ScrollReveal delay={80}>
            <a
              href="mailto:juli.gauna09@gmail.com"
              className="card-glass card-hover-landing flex items-center justify-center gap-3 px-6 py-4 group"
            >
              <div className="w-12 h-12 bg-[var(--chip-bg)] rounded-xl flex items-center justify-center group-hover:bg-[var(--emerald-cta)] transition-colors duration-200">
                <Mail className="w-6 h-6 text-[var(--emerald-cta)] group-hover:text-[var(--emerald-deep)] transition-colors" />
              </div>
              <div className="text-left">
                <p className="font-['Inter'] text-xs text-[#D1E7E3]/80">Email</p>
                <p className="font-['Inter'] font-medium text-white">juli.gauna09@gmail.com</p>
              </div>
            </a>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <a
              href="tel:3795031464"
              className="card-glass card-hover-landing flex items-center justify-center gap-3 px-6 py-4 group"
            >
              <div className="w-12 h-12 bg-[var(--chip-bg)] rounded-xl flex items-center justify-center group-hover:bg-[var(--emerald-cta)] transition-colors duration-200">
                <Phone className="w-6 h-6 text-[var(--emerald-cta)] group-hover:text-[var(--emerald-deep)] transition-colors" />
              </div>
              <div className="text-left">
                <p className="font-['Inter'] text-xs text-[#D1E7E3]/80">Teléfono</p>
                <p className="font-['Inter'] font-medium text-white">54 9 3795 031464</p>
              </div>
            </a>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={200}>
          <a
            href="https://wa.me/543795031464"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-landing inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-['Inter'] font-semibold"
          >
            <Send className="w-5 h-5" />
            Contactar
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
