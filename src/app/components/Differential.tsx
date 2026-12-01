import { ChartBar, FileSpreadsheet, Package, Wallet } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const projects = [
  {
    icon: Package,
    title: 'Seguimiento de inventarios',
    description: 'Registros en Excel para organizar y consultar información de inventario.',
  },
  {
    icon: Wallet,
    title: 'Seguimiento financiero y de clientes',
    description: 'Planillas para ordenar y consultar datos de finanzas y clientes.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Automatización de cálculos',
    description: 'Soluciones en Excel para simplificar cálculos recurrentes y apoyar el control administrativo.',
  },
  {
    icon: ChartBar,
    title: 'Reportes de gestión',
    description: 'Organización de datos y generación de reportes en Excel para facilitar el seguimiento y la toma de decisiones.',
  },
];

export function Differential() {
  return (
    <section id="differential" aria-labelledby="projects-title" className="py-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 id="projects-title" className="font-['Poppins'] text-3xl md:text-4xl lg:text-[36px] text-white mb-4 font-semibold">
              Proyectos aplicados a la gestión
            </h2>
            <p className="font-['Inter'] text-lg text-[#CFDFEA]">
              Trabajos independientes de análisis de datos y automatización con Excel.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map(({ icon: Icon, title, description }, index) => (
            <ScrollReveal key={title} delay={index * 80} className="h-full">
              <article className="card-glass card-hover-landing h-full flex items-start gap-4 p-6">
                <div className="shrink-0 w-12 h-12 bg-[var(--chip-bg)] rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[var(--ocean-cta)]" />
                </div>
                <div>
                  <h3 className="font-['Inter'] font-semibold text-white mb-1">{title}</h3>
                  <p className="font-['Inter'] text-[#CFDFEA] text-sm leading-relaxed">{description}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mt-8 border-t border-white/10 pt-6">
            <h3 className="font-['Inter'] font-semibold text-white mb-2">Proyectos web y de e-commerce</h3>
            <p className="font-['Inter'] text-[#CFDFEA] text-sm leading-relaxed">
              Sitios web, landing pages y tiendas online desarrollados en Paraná Studio, con participación en el diseño de interfaces y la puesta en producción.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
