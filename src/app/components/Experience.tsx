import { Calendar, FileSpreadsheet, Layout } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const experiences = [
  {
    icon: Calendar,
    title: 'Secretaria administrativa',
    place: 'So Beauty Estética',
    reference: 'Ref: 3624-314491',
    period: 'Nov 2022 – Mar 2023',
    description:
      'Brindé asistencia en la gestión de proveedores y pagos, organicé documentación administrativa y elaboré informes con Word y Looker Studio. Coordiné agendas y turnos y atendí consultas y seguimientos por WhatsApp Business.',
    skills: ['Proveedores y pagos', 'Agenda', 'Documentación', 'Atención al cliente', 'Word', 'Looker Studio', 'Excel'],
  },
  {
    icon: FileSpreadsheet,
    title: 'Análisis y gestión de datos con Excel',
    place: 'Proyectos independientes (freelance)',
    period: 'Mar 2025 – actualidad',
    description:
      'Desarrollé planillas de Excel para automatizar cálculos, generar reportes y llevar controles administrativos. Implementé registros para el seguimiento de inventarios, finanzas y clientes.',
    skills: ['Excel avanzado', 'Análisis de datos', 'Reportes', 'Automatización', 'Organización de información'],
  },
  {
    icon: Layout,
    title: 'Frontend y diseño UX/UI',
    place: 'Paraná Studio (emprendimiento)',
    reference: 'Ref: 3794-725842',
    period: 'Dic 2025 – actualidad',
    description:
      'Participé en el análisis de requerimientos, el prototipado y la puesta en producción de sitios web y tiendas online. Estas tareas son aplicables al relevamiento de necesidades y la resolución de problemas en proyectos internos.',
    skills: ['Análisis de requerimientos', 'Frontend responsive', 'UX/UI', 'E-commerce', 'Prototipado'],
  },
];

export function Experience() {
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
            <p className="font-['Inter'] text-lg text-[#CFDFEA] max-w-2xl mx-auto">
              Gestión administrativa, automatización con Excel y análisis de requerimientos en proyectos digitales.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;

            return (
              <ScrollReveal key={exp.title} delay={index * 80} className="h-full">
                <article
                  className="card-glass card-hover-landing h-full min-h-0 p-5 sm:p-6 md:p-8 flex flex-col gap-4"
                >
                  <div className="flex items-start gap-4 flex-shrink-0">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-[var(--chip-bg)]">
                      <Icon className="w-6 h-6 text-[var(--ocean-cta)]" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <h3 className="font-['Inter'] font-bold text-base sm:text-lg text-white leading-tight tracking-tight">
                        {exp.title}
                      </h3>
                      <p className="font-['Inter'] font-medium text-sm text-[#CFDFEA]">
                        {exp.place}
                        {exp.reference ? ` | ${exp.reference}` : ''}
                      </p>
                      {exp.period ? (
                        <p className="font-['Inter'] text-xs text-[#CFDFEA]/80">
                          {exp.period}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <p className="font-['Inter'] text-[#CFDFEA] text-sm leading-relaxed flex-shrink-0">
                    {exp.description}
                  </p>

                  <div className="flex-1 min-h-0 hidden md:block" aria-hidden="true" />

                  <div className="flex-shrink-0 md:mt-auto pt-4 border-t border-white/10">
                    <p className="font-['Inter'] text-xs font-medium text-[#CFDFEA]/80 uppercase tracking-wide mb-2">
                      Competencias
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
