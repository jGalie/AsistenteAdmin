import { GraduationCap } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 id="education-title" className="text-center font-['Poppins'] text-3xl md:text-4xl lg:text-[36px] text-white mb-12 font-semibold">
            Formación académica
          </h2>
        </ScrollReveal>

        <ScrollReveal>
          <article className="card-glass flex items-start gap-4 p-6 md:p-8">
            <div className="shrink-0 w-12 h-12 bg-[var(--chip-bg)] rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-[var(--ocean-cta)]" />
            </div>
            <div>
              <h3 className="font-['Poppins'] text-xl text-white mb-2 font-semibold">
                Licenciatura en Sistemas de la Información
              </h3>
              <p className="font-['Inter'] text-[#CFDFEA] leading-relaxed">
                Esta formación me ayuda a analizar cómo se realizan las tareas, organizar la información y detectar oportunidades para digitalizar registros y automatizar procesos administrativos.
              </p>
            </div>
          </article>
        </ScrollReveal>
      </div>
    </section>
  );
}
