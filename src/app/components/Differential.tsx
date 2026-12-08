import { ChartBar, FileSpreadsheet, Package, Wallet, type LucideIcon } from 'lucide-react';

type Project = {
  icon: LucideIcon;
  title: string;
  description: string;
  image?: { src: string; alt: string };
  demo?: { href: string; label: string };
};

const projects: Project[] = [
  { icon: Package, title: 'Gestión de inventarios', description: 'Registros en Excel que reúnen los datos de inventario y permiten consultarlos y darles seguimiento desde la misma planilla.' },
  { icon: Wallet, title: 'Gestión financiera y de clientes', description: 'Planillas que estructuran información financiera y comercial para facilitar la consulta de movimientos y registros de clientes.' },
  { icon: FileSpreadsheet, title: 'Automatización de cálculos', description: 'Planillas con fórmulas que resuelven cálculos recurrentes y evitan repetir las mismas operaciones de forma manual.' },
  { icon: ChartBar, title: 'Reportes de gestión', description: 'Reportes que reúnen y presentan datos de seguimiento para facilitar su análisis y apoyar la toma de decisiones.' },
];

export function Differential() {
  return (
    <section id="differential" aria-labelledby="projects-title" className="landing-section">
      <h2 id="projects-title" className="landing-heading">Proyectos aplicados a la gestión</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map(({ icon: Icon, title, description, image, demo }) => (
          <article key={title} className="card-glass p-5">
            <div className="flex items-start gap-3">
              <Icon aria-hidden="true" className="mt-1 size-6 shrink-0 text-[var(--ocean-cta)]" />
              <div>
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-1 leading-relaxed text-[#CFDFEA]">{description}</p>
              </div>
            </div>
            {image && <img src={image.src} alt={image.alt} loading="lazy" className="mt-4 w-full rounded-lg" />}
            {demo && <a href={demo.href} className="mt-3 inline-block text-[var(--ocean-cta)] underline">{demo.label}</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
