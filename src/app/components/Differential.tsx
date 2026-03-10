import { Heart, Calendar, Clock, MessageCircle } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function Differential() {
  const items = [
    {
      icon: Clock,
      text: 'Comprensión real de tiempos y servicios.',
    },
    {
      icon: Calendar,
      text: 'Capacidad para coordinar agenda con criterio técnico.',
    },
    {
      icon: Heart,
      text: 'Posibilidad de asistencia en momentos de alta demanda.',
    },
    {
      icon: MessageCircle,
      text: 'Asesoramiento básico a clientas.',
    },
  ];

  return (
    <section id="differential" className="py-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 chip-skill mb-4">
              <p className="text-sm font-['Inter'] font-medium">Qué aporto</p>
            </div>
            <h2 className="font-['Poppins'] text-3xl md:text-4xl lg:text-[36px] text-white font-semibold">
              Valor agregado para el equipo
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="card-glass card-hover-landing flex items-start gap-4 p-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-[var(--chip-bg)] rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[var(--emerald-cta)]" />
                  </div>
                  <p className="font-['Inter'] text-[#D1E7E3] leading-relaxed pt-1">
                    {item.text}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
