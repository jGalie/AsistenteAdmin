import { useEffect, useRef, useState } from 'react';
import { Calendar, ShoppingBag, FileSpreadsheet, Sparkles } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const experiences = [
  {
    icon: FileSpreadsheet,
    title: 'Freelance en Análisis y Gestión de Datos',
    place: 'Proyectos Independientes',
    period: '2025 – Actualidad',
    description:
      'Desarrollo de libros de Excel personalizados para automatización de cálculos y generación de reportes. Implementación de sistemas de control para inventarios, finanzas y seguimiento de clientes. Trabajo directo con clientes para organizar información y optimizar procesos administrativos.',
    skills: ['Excel', 'Automatización', 'Reportes', 'Control de datos', 'Organización'],
    color: 'rose',
  },
  {
    icon: ShoppingBag,
    title: 'Vendedora y Cajera Multifuncional',
    place: 'Lourdes Martinez',
    period: '2024 – Junio a Agosto',
    description:
      'Atención personalizada al cliente y asesoramiento en productos según necesidades. Manejo integral de caja con distintos medios de pago y control diario de ingresos. Gestión de stock y reposición de mercadería mediante sistema de control.',
    skills: ['Atención al cliente', 'Manejo de caja', 'Medios de pago digitales', 'Control de stock'],
    color: 'gold',
  },
  {
    icon: Calendar,
    title: 'Secretaria Administrativa',
    place: 'So Beauty Estética',
    period: 'Nov 2022 – Mar 2023',
    description:
      'Gestión de agenda y coordinación de turnos mediante herramientas digitales. Registro y seguimiento de presupuestos en Excel. Atención personalizada a través de WhatsApp Business y organización de documentación administrativa. Apoyo en gestión de proveedores y seguimiento de pagos.',
    skills: ['Gestión de agenda', 'Excel', 'WhatsApp Business', 'Organización documental', 'Proveedores'],
    color: 'rose',
  },
  {
    icon: Sparkles,
    title: 'Experiencia en Técnicas de Uñas',
    place: 'Formación y práctica independiente',
    period: '',
    description:
      'Conocimiento práctico en técnicas, productos y tiempos reales de servicio del rubro estética. Comprensión de la dinámica operativa del salón y planificación adecuada de turnos según la duración de cada procedimiento.',
    skills: ['Técnicas de uñas', 'Productos', 'Tiempos de servicio', 'Organización operativa'],
    color: 'gold',
  },
];

const MD_BREAKPOINT = 768;

export function Experience() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [maxCardHeight, setMaxCardHeight] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsDesktop(window.innerWidth >= MD_BREAKPOINT);
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    const syncHeight = () => {
      if (window.innerWidth < MD_BREAKPOINT) return;
      const grid = gridRef.current;
      if (!grid) return;
      const articles = grid.querySelectorAll('article');
      if (!articles.length) return;
      const heights = Array.from(articles).map((el) => el.getBoundingClientRect().height);
      const max = Math.max(...heights);
      setMaxCardHeight(max);
    };

    syncHeight();
    const ro = new ResizeObserver(syncHeight);
    if (gridRef.current) ro.observe(gridRef.current);
    window.addEventListener('resize', syncHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncHeight);
    };
  }, []);

  return (
    <section
      id="experience"
      className="py-20 px-4 md:px-8 bg-gradient-to-b from-white to-[var(--nude-100)]"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-[var(--rose-powder-soft)] rounded-[12px] mb-4 animate-radius">
              <p className="text-sm font-['Inter'] text-[var(--primary)]">Trayectoria</p>
            </div>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[var(--foreground)] mb-4">
              Experiencia
            </h2>
            <p className="font-['Inter'] text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
              Antecedentes en administración, atención al cliente y conocimiento del rubro belleza.
            </p>
          </div>
        </ScrollReveal>

        <div ref={gridRef} className="grid md:grid-cols-2 gap-6 md:gap-8">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            const bgColor = exp.color === 'rose' ? 'var(--rose-100)' : 'var(--gold-100)';

            return (
              <ScrollReveal key={index} delay={index * 80} className="h-full">
                <article
                  className="h-full min-h-0 bg-white rounded-[12px] p-4 sm:p-6 md:p-8 shadow-md hover:shadow-lg transition-all duration-300 border border-[var(--border)] flex flex-col gap-3 sm:gap-4 animate-radius"
                  style={isDesktop && maxCardHeight != null ? { minHeight: maxCardHeight } : undefined}
                >
                  <div className="flex items-start gap-4 flex-shrink-0">
                    <div
                      className="flex-shrink-0 w-12 h-12 rounded-[12px] flex items-center justify-center animate-radius"
                      style={{ backgroundColor: bgColor }}
                    >
                      <Icon className="w-6 h-6 text-[var(--primary)]" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <h3 className="font-['Inter'] font-bold text-base sm:text-lg text-[var(--foreground)] leading-tight tracking-tight">
                        {exp.title}
                      </h3>
                      <p className="font-['Inter'] font-medium text-sm text-[var(--foreground)]/95">
                        {exp.place}
                      </p>
                      {exp.period ? (
                        <p className="font-['Inter'] text-xs text-[var(--muted-foreground)]">
                          {exp.period}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <p className="font-['Inter'] text-[var(--muted-foreground)] text-sm leading-relaxed md:line-clamp-4 flex-shrink-0">
                    {exp.description}
                  </p>

                  <div className="flex-1 min-h-0 hidden md:block" aria-hidden="true" />

                  <div className="flex-shrink-0 md:mt-auto">
                    <p className="font-['Inter'] text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wide mb-2">
                      Skills
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <li key={skillIndex}>
                          <span className="inline-block px-3 py-1.5 bg-[var(--nude-100)] text-[var(--foreground)] rounded-[12px] text-sm font-['Inter'] animate-radius">
                            {skill}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
