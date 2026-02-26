import { Send, Mail, Phone } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 md:px-8 bg-gradient-to-b from-[var(--nude-100)] to-[var(--rose-50)]">
      <div className="max-w-4xl mx-auto text-center">
        <ScrollReveal>
          <div className="inline-block px-4 py-2 bg-white rounded-[12px] mb-6 animate-radius">
            <p className="text-sm font-['Inter'] text-[var(--primary)]">Contacto</p>
          </div>

          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[var(--foreground)] mb-6 leading-tight">
            Lista para aportar organización, buena atención y conocimiento técnico al equipo de Umara Nails.
          </h2>

          <p className="font-['Inter'] text-lg text-[var(--muted-foreground)] mb-10 max-w-2xl mx-auto">
            Disponible para sumar valor desde el primer día. Me encantaría formar parte de su equipo.
          </p>
        </ScrollReveal>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-10">
          <ScrollReveal delay={80}>
            <a
              href="mailto:juli.gauna09@gmail.com"
              className="flex items-center justify-center gap-3 px-6 py-4 bg-white rounded-[12px] shadow-md hover:shadow-lg transition-all duration-300 group border border-[var(--border)] animate-radius"
            >
              <div className="w-12 h-12 bg-[var(--rose-100)] rounded-[12px] flex items-center justify-center group-hover:bg-[var(--primary)] transition-colors animate-radius">
                <Mail className="w-6 h-6 text-[var(--primary)] group-hover:text-white transition-colors" />
              </div>
              <div className="text-left">
                <p className="font-['Inter'] text-xs text-[var(--muted-foreground)]">Email</p>
                <p className="font-['Inter'] font-medium text-[var(--foreground)]">juli.gauna09@gmail.com</p>
              </div>
            </a>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <a
              href="tel:3795031464"
              className="flex items-center justify-center gap-3 px-6 py-4 bg-white rounded-[12px] shadow-md hover:shadow-lg transition-all duration-300 group border border-[var(--border)] animate-radius"
            >
              <div className="w-12 h-12 bg-[var(--gold-100)] rounded-[12px] flex items-center justify-center group-hover:bg-[var(--primary)] transition-colors animate-radius">
                <Phone className="w-6 h-6 text-[var(--primary)] group-hover:text-white transition-colors" />
              </div>
              <div className="text-left">
                <p className="font-['Inter'] text-xs text-[var(--muted-foreground)]">Teléfono</p>
                <p className="font-['Inter'] font-medium text-[var(--foreground)]">3795031464</p>
              </div>
            </a>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={200}>
          <a
            href="https://wa.me/543795031464"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--primary)] text-white rounded-[12px] font-['Inter'] font-medium transition-all duration-300 hover:bg-[var(--gold-300)] hover:shadow-lg hover:scale-[1.02] animate-radius"
          >
            <Send className="w-5 h-5" />
            Contactarme
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
