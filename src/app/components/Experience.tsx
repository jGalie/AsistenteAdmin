import { Calendar, ShoppingBag, FileSpreadsheet, Sparkles } from 'lucide-react';

const experiences = [
  {
    icon: FileSpreadsheet,
    title: 'Freelance en Análisis y Gestión de Datos',
    place: 'Proyectos Independientes',
    period: '2025 – Actualidad',
    description:
      'Diseño de libros de Excel para organización administrativa y control de datos.',
    skills: ['Excel', 'Organización', 'Control de datos', 'Automatización básica'],
    color: 'rose',
  },
  {
    icon: ShoppingBag,
    title: 'Vendedora y Cajera Multifuncional',
    place: 'Lourdes Martinez',
    period: '2024',
    description:
      'Asesoramiento personalizado al público. Manejo de caja y control de stock. Gestión de medios de pago digitales y cierre diario.',
    skills: ['Manejo de caja', 'Asesoramiento', 'Atención personalizada', 'Control de stock'],
    color: 'gold',
  },
  {
    icon: Calendar,
    title: 'Secretaria Administrativa',
    place: 'So Beauty Estética',
    period: '2022 – 2023',
    description:
      'Gestión de turnos y agenda digital. Coordinación mediante WhatsApp Business y Excel para seguimiento de clientas y presupuestos. Organización de documentación.',
    skills: ['Gestión de turnos', 'WhatsApp Business', 'Excel', 'Atención al cliente'],
    color: 'rose',
  },
  {
    icon: Sparkles,
    title: 'Experiencia Práctica en Técnicas de Uñas',
    place: 'Formación y práctica independiente',
    period: '',
    description:
      'Conocimiento en técnicas, productos y tiempos de servicio del rubro estética.',
    skills: ['Técnicas de uñas', 'Productos', 'Tiempos de servicio', 'Comprensión operativa del servicio'],
    color: 'gold',
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 px-4 md:px-8 bg-gradient-to-b from-white to-[var(--nude-100)]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[var(--rose-powder-soft)] rounded-[12px] mb-4">
            <p className="text-sm font-['Inter'] text-[var(--primary)]">Trayectoria</p>
          </div>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[var(--foreground)] mb-4">
            Experiencia
          </h2>
          <p className="font-['Inter'] text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
            Antecedentes en administración, atención al cliente y conocimiento del rubro belleza.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            const bgColor = exp.color === 'rose' ? 'var(--rose-100)' : 'var(--gold-100)';

            return (
              <article
                key={index}
                className="bg-white rounded-[12px] p-6 md:p-8 shadow-md hover:shadow-lg transition-all duration-300 border border-[var(--border)] flex flex-col gap-4"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-[12px] flex items-center justify-center"
                    style={{ backgroundColor: bgColor }}
                  >
                    <Icon className="w-6 h-6 text-[var(--primary)]" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="font-['Inter'] font-semibold text-xl text-[var(--foreground)] leading-tight">
                      {exp.title}
                    </h3>
                    <p className="font-['Inter'] font-medium text-base text-[var(--foreground)]/90">
                      {exp.place}
                    </p>
                    {exp.period ? (
                      <p className="font-['Inter'] text-sm text-[var(--muted-foreground)]">
                        {exp.period}
                      </p>
                    ) : null}
                  </div>
                </div>

                <p className="font-['Inter'] text-[var(--muted-foreground)] text-sm leading-relaxed line-clamp-2">
                  {exp.description}
                </p>

                <div className="mt-0">
                  <p className="font-['Inter'] text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-2">
                    Skills
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, skillIndex) => (
                      <li key={skillIndex}>
                        <span className="inline-block px-3 py-1.5 bg-[var(--nude-100)] text-[var(--foreground)] rounded-[12px] text-sm font-['Inter']">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
