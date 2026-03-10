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
    <section id="about" className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 chip-skill mb-4">
              <p className="text-sm font-['Inter'] font-medium">Perfil profesional</p>
            </div>
            <h2 className="font-['Poppins'] text-3xl md:text-4xl lg:text-[36px] text-white mb-4 font-semibold">
              Perfil Profesional
            </h2>
            <p className="font-['Inter'] text-lg text-[#D1E7E3] max-w-2xl mx-auto">
              Organización, responsabilidad y conocimiento del rubro belleza para sumar al equipo.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {points.map((item, i) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="card-glass card-hover-landing flex gap-4 p-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-[var(--chip-bg)] rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[var(--emerald-cta)]" />
                  </div>
                  <div>
                    <h3 className="font-['Inter'] font-semibold text-lg text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="font-['Inter'] text-[#D1E7E3] text-sm leading-relaxed">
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
