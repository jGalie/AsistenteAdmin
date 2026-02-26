import { Calendar, UserCheck, Sparkles, Package } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function AboutMe() {
  const points = [
    {
      icon: Calendar,
      title: 'Organización y responsabilidad',
      text: 'Manejo de agenda y turnos con criterio, priorizando un flujo ordenado y atención personalizada.',
    },
    {
      icon: UserCheck,
      title: 'Atención personalizada',
      text: 'Enfoque en cada clienta, asesoramiento y comunicación clara en cada contacto.',
    },
    {
      icon: Sparkles,
      title: 'Conocimiento en técnicas de uñas',
      text: 'Formación práctica en kapping, semipermanente, esculpidas y soft gel. Manejo de productos y tiempos de servicio.',
    },
    {
      icon: Package,
      title: 'Productos y tiempos',
      text: 'Comprensión real de duraciones y necesidades de cada servicio para coordinar la agenda con criterio técnico.',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-[var(--rose-powder-soft)] rounded-[12px] mb-4 animate-radius">
              <p className="text-sm font-['Inter'] text-[var(--primary)]">Perfil profesional</p>
            </div>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[var(--foreground)] mb-4">
              Perfil Profesional
            </h2>
            <p className="font-['Inter'] text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
              Organización, responsabilidad y conocimiento del rubro belleza para sumar al equipo.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {points.map((item, i) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={i} delay={i * 80}>
                <div
                  className="flex gap-4 p-6 bg-[var(--nude-50)] rounded-[12px] border border-[var(--border)] hover:shadow-md transition-shadow animate-radius"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-[var(--rose-100)] rounded-[12px] flex items-center justify-center animate-radius">
                  <Icon className="w-6 h-6 text-[var(--primary)]" />
                </div>
                <div>
                  <h3 className="font-['Inter'] font-semibold text-lg text-[var(--foreground)] mb-1">
                    {item.title}
                  </h3>
                  <p className="font-['Inter'] text-[var(--muted-foreground)] text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
