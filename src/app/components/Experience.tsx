import { ClipboardList, FileSpreadsheet } from 'lucide-react';

const experiences = [
  {
    icon: FileSpreadsheet,
    title: 'Freelance en análisis y gestión de datos con Excel',
    organization: 'Proyectos independientes',
    period: 'Marzo de 2025 – Actualidad',
    responsibilities: [
      'Organizar, procesar y estructurar datos mediante Microsoft Excel.',
      'Diseñar planillas personalizadas con fórmulas avanzadas para automatizar cálculos y reportes.',
      'Elaborar reportes para el seguimiento y control de información.',
      'Desarrollar soluciones para la gestión de inventarios, finanzas y registros de clientes.',
      'Identificar los requerimientos de los clientes y optimizar los procesos de gestión de información.',
    ],
  },
  {
    icon: ClipboardList,
    title: 'Secretaria administrativa',
    organization: 'So Beauty Estética',
    period: 'Noviembre de 2022 – Marzo de 2023',
    referenceAvailable: true,
    responsibilities: [
      'Cargar, actualizar y mantener registros de clientes.',
      'Registrar turnos, presupuestos y datos administrativos mediante Excel.',
      'Organizar, clasificar y archivar documentación administrativa.',
      'Procesar órdenes de compra y realizar el seguimiento de pagos a proveedores.',
      'Elaborar informes y presentaciones mediante Microsoft Word y Looker Studio.',
      'Gestionar agendas electrónicas y atender consultas mediante WhatsApp Business.',
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="landing-section">
      <h2 id="experience-title" className="landing-heading">Experiencia laboral</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {experiences.map(({ icon: Icon, title, organization, period, responsibilities, referenceAvailable }) => (
          <article key={title} className="card-glass flex flex-col p-5 md:p-6">
            <header className="mb-4 flex items-start gap-3">
              <Icon aria-hidden="true" className="mt-1 size-6 shrink-0 text-[var(--ocean-cta)]" />
              <div>
                <h3 className="text-lg font-semibold leading-snug text-white">{title}</h3>
                <p className="mt-1 text-sm text-[#CFDFEA]">{organization}</p>
                <p className="text-sm text-[#CFDFEA]">{period}</p>
              </div>
            </header>
            <ul className="landing-list mb-3">
              {responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
            </ul>
            {referenceAvailable && <p className="mt-auto pt-2 text-sm text-[#CFDFEA]">Referencia laboral disponible a solicitud.</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
