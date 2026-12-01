import { Send, Mail, Phone } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <ScrollReveal>
          <h2 className="font-['Poppins'] text-3xl md:text-4xl lg:text-[36px] text-white mb-4 leading-tight font-semibold">
            Contacto
          </h2>

          <p className="font-['Inter'] text-lg text-[#CFDFEA] mb-10 max-w-2xl mx-auto">
            Podés contactarme para conversar sobre oportunidades en gestión administrativa, soporte a la dirección y análisis de datos.
          </p>
        </ScrollReveal>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-10">
          <ScrollReveal delay={80}>
            <a
              href="mailto:juli.gauna09@gmail.com"
              className="card-glass card-hover-landing flex items-center justify-center gap-3 px-6 py-4 group"
            >
              <div className="w-12 h-12 shrink-0 bg-[var(--chip-bg)] rounded-xl flex items-center justify-center group-hover:bg-[var(--ocean-cta)] transition-colors duration-200">
                <Mail className="w-6 h-6 text-[var(--ocean-cta)] group-hover:text-[var(--ocean-deep)] transition-colors" />
              </div>
              <div className="min-w-0 text-left">
                <p className="font-['Inter'] text-xs text-[#CFDFEA]/80">Email</p>
                <p className="font-['Inter'] font-medium text-white break-all">juli.gauna09@gmail.com</p>
              </div>
            </a>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <a
              href="tel:+543795031464"
              className="card-glass card-hover-landing flex items-center justify-center gap-3 px-6 py-4 group"
            >
              <div className="w-12 h-12 shrink-0 bg-[var(--chip-bg)] rounded-xl flex items-center justify-center group-hover:bg-[var(--ocean-cta)] transition-colors duration-200">
                <Phone className="w-6 h-6 text-[var(--ocean-cta)] group-hover:text-[var(--ocean-deep)] transition-colors" />
              </div>
              <div className="min-w-0 text-left">
                <p className="font-['Inter'] text-xs text-[#CFDFEA]/80">Teléfono</p>
                <p className="font-['Inter'] font-medium text-white">+54 3795 031464</p>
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
            Escribir por WhatsApp
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
