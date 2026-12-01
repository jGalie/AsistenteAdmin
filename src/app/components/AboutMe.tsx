import { Calendar, UserCheck, FileSpreadsheet, FolderOpen } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function AboutMe() {
  const points = [
    {
      icon: Calendar,
      title: 'Organización y responsabilidad',
      text: 'Coordiné agendas y turnos con herramientas digitales y organicé documentación administrativa.',
    },
    {
      icon: UserCheck,
      title: 'Atención y seguimiento de clientes',
      text: 'Atendí consultas y realicé seguimiento por WhatsApp Business.',
    },
    {
      icon: FileSpreadsheet,
      title: 'Excel y automatización',
      text: 'Automaticé cálculos y preparé reportes para el seguimiento de inventarios, finanzas y clientes.',
    },
    {
      icon: FolderOpen,
      title: 'Soporte a la gestión',
      text: 'Puedo aplicar mi experiencia con registros y planillas al seguimiento de compras, presupuestos y vencimientos, y aportar información ordenada para apoyar a la dirección.',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-['Poppins'] text-3xl md:text-4xl lg:text-[36px] text-white mb-4 font-semibold">
              Perfil profesional
            </h2>
            <p className="font-['Inter'] text-lg text-[#CFDFEA] max-w-2xl mx-auto">
              Tengo experiencia administrativa y formación en Sistemas de la Información. Organizo registros y agendas, analizo datos y uso herramientas digitales para simplificar tareas recurrentes.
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
                    <Icon className="w-6 h-6 text-[var(--ocean-cta)]" />
                  </div>
                  <div>
                    <h3 className="font-['Inter'] font-semibold text-lg text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="font-['Inter'] text-[#CFDFEA] text-sm leading-relaxed">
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
