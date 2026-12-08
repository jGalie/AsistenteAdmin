import { Building2, ClipboardList, Database, FileSpreadsheet } from 'lucide-react';

const categories = [
  {
    icon: Building2,
    title: 'Sistemas de gestión empresarial',
    items: ['Tango Gestión (ERP)', 'VTEX', 'Dynamis'],
  },
  {
    icon: FileSpreadsheet,
    title: 'Herramientas ofimáticas',
    items: ['Microsoft Excel y Microsoft Word', 'Automatización de planillas mediante fórmulas', 'Elaboración de informes y reportes'],
  },
  {
    icon: Database,
    title: 'Gestión y análisis de datos',
    items: ['Procesamiento y estructuración de información', 'Bases de datos y SQL (conocimientos académicos)', 'Visualización con Looker Studio', 'Actualización de registros digitales'],
  },
  {
    icon: ClipboardList,
    title: 'Gestión administrativa',
    items: ['Registro y seguimiento de información', 'Gestión de inventarios', 'Organización documental', 'Seguimiento de proveedores y pagos'],
  },
];

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="landing-section">
      <h2 id="skills-title" className="landing-heading">Competencias técnicas y herramientas</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map(({ icon: Icon, title, items }) => (
          <article key={title} className="card-glass p-5">
            <Icon aria-hidden="true" className="mb-3 size-6 text-[var(--ocean-cta)]" />
            <h3 className="mb-3 font-semibold text-white">{title}</h3>
            <ul className="landing-list">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
