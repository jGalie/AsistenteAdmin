import { Heart, Calendar, Clock, MessageCircle } from 'lucide-react';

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
    <section id="differential" className="py-20 px-4 md:px-8 bg-[var(--rose-powder-soft)]/60">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-white/80 rounded-[12px] mb-4">
            <p className="text-sm font-['Inter'] text-[var(--primary)]">Qué aporto</p>
          </div>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[var(--foreground)]">
            Valor agregado para el equipo
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="flex items-start gap-4 p-6 bg-white rounded-[12px] shadow-sm border border-[var(--border)]"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-[var(--gold-100)] rounded-[12px] flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[var(--primary)]" />
                </div>
                <p className="font-['Inter'] text-[var(--foreground)] leading-relaxed pt-1">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
