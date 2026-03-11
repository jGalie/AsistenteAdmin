import { useEffect, useRef, useState } from 'react';
import { Calendar, FileSpreadsheet, Layout } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const experiences = [
  {
    icon: Layout,
    title: 'FRONTEND · UX/UI DESIGNER',
    place: 'PARANÁ STUDIO (EMPRENDIMIENTO)',
    reference: 'Ref: 3794-725842',
    period: '2025 – Diciembre a Actualidad',
    description:
      'Diseño y desarrollo de sitios web, landing pages y tiendas e-commerce priorizando usabilidad y estética visual. Maquetación frontend responsive con enfoque en experiencia de usuario (UX/UI). Participación en análisis de requerimientos, prototipado de interfaces y puesta en producción de proyectos digitales.',
    skills: ['Frontend', 'UX/UI', 'Responsive Design', 'E-commerce', 'Prototipado'],
  },
  {
    icon: FileSpreadsheet,
    title: 'Freelance en Análisis y Gestión de Datos con Excel',
    place: 'Proyectos Independientes',
    period: '2025 – Marzo a Actualidad',
    description:
      'Desarrollo de soluciones en Excel para automatización de cálculos, generación de reportes y control administrativo. Implementación de sistemas de seguimiento para inventarios, finanzas y clientes. Organización de datos para optimizar procesos y facilitar la toma de decisiones.',
    skills: ['Excel avanzado', 'Análisis de datos', 'Reportes', 'Automatización', 'Organización de información'],
  },
  {
    icon: Calendar,
    title: 'SECRETARIA ADMINISTRATIVA',
    place: 'SO BEAUTY ESTETICA',
    reference: 'Ref: 3624-314491',
    period: 'Nov 2022 – Mar 2023',
    description:
      'Gestión de agenda y coordinación de turnos mediante herramientas digitales. Atención y seguimiento de clientes a través de WhatsApp Business. Organización de documentación administrativa, elaboración de informes en Word y Looker Studio y asistencia en gestión de proveedores y pagos.',
    skills: ['Gestión administrativa', 'Atención al cliente', 'Excel', 'Organización documental', 'Reportes'],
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
    <section id="experience" className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 chip-skill mb-4">
              <p className="text-sm font-['Inter'] font-medium">Trayectoria</p>
            </div>
            <h2 className="font-['Poppins'] text-3xl md:text-4xl lg:text-[36px] text-white mb-4 font-semibold">
              Experiencia
            </h2>
            <p className="font-['Inter'] text-lg text-[#D1E7E3] max-w-2xl mx-auto">
              Gestión de tiendas online, análisis de datos, frontend y UX/UI.
            </p>
          </div>
        </ScrollReveal>

        <div ref={gridRef} className="grid md:grid-cols-2 gap-6 md:gap-8">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;

            return (
              <ScrollReveal key={index} delay={index * 80} className="h-full">
                <article
                  className="card-glass card-hover-landing h-full min-h-0 p-5 sm:p-6 md:p-8 flex flex-col gap-4"
                  style={isDesktop && maxCardHeight != null ? { minHeight: maxCardHeight } : undefined}
                >
                  <div className="flex items-start gap-4 flex-shrink-0">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-[var(--chip-bg)]">
                      <Icon className="w-6 h-6 text-[var(--emerald-cta)]" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <h3 className="font-['Inter'] font-bold text-base sm:text-lg text-white leading-tight tracking-tight">
                        {exp.title}
                      </h3>
                      <p className="font-['Inter'] font-medium text-sm text-[#D1E7E3]">
                        {exp.place}
                        {exp.reference ? ` | ${exp.reference}` : ''}
                      </p>
                      {exp.period ? (
                        <p className="font-['Inter'] text-xs text-[#D1E7E3]/80">
                          {exp.period}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <p className="font-['Inter'] text-[#D1E7E3] text-sm leading-relaxed md:line-clamp-4 flex-shrink-0">
                    {exp.description}
                  </p>

                  <div className="flex-1 min-h-0 hidden md:block" aria-hidden="true" />

                  <div className="flex-shrink-0 md:mt-auto pt-4 border-t border-white/10">
                    <p className="font-['Inter'] text-xs font-medium text-[#D1E7E3]/80 uppercase tracking-wide mb-2">
                      Skills
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <li key={skillIndex}>
                          <span className="chip-skill inline-block text-sm font-['Inter']">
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
