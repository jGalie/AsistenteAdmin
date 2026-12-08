import { FolderOpen, SearchCheck, Workflow, RefreshCw } from 'lucide-react';

const strengths = [
  {
    icon: FolderOpen,
    title: 'Organización y gestión de información',
    description: 'Ordeno la información para que sea fácil de consultar y establezco prioridades cuando coinciden varias tareas o plazos.',
  },
  {
    icon: SearchCheck,
    title: 'Pensamiento analítico',
    description: 'Reviso la consistencia de los datos, identifico discrepancias y analizo su origen antes de decidir cómo resolverlas.',
  },
  {
    icon: Workflow,
    title: 'Optimización de procesos',
    description: 'Identifico pasos repetitivos que se pueden simplificar y resuelvo imprevistos con autonomía, teniendo en cuenta su impacto en el equipo.',
  },
  {
    icon: RefreshCw,
    title: 'Adaptabilidad tecnológica',
    description: 'Aprendo nuevos sistemas a partir de los procedimientos del equipo. Comunico dudas y cambios con claridad para facilitar la coordinación.',
  },
];

export function AboutMe() {
  return (
    <section id="about" aria-labelledby="about-title" className="landing-section">
      <h2 id="about-title" className="landing-heading">Perfil profesional</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {strengths.map(({ icon: Icon, title, description }) => (
          <article key={title} className="card-glass flex items-start gap-3 p-5">
            <Icon aria-hidden="true" className="mt-1 size-6 shrink-0 text-[var(--ocean-cta)]" />
            <div>
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="mt-1 leading-relaxed text-[#CFDFEA]">{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
