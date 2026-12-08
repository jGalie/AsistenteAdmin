import { BookOpen, GraduationCap } from 'lucide-react';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="landing-section">
      <h2 id="education-title" className="landing-heading">Formación académica y complementaria</h2>
      <div className="grid items-start gap-4 md:grid-cols-[2fr_1fr]">
        <article className="card-glass p-5 md:p-6">
          <GraduationCap aria-hidden="true" className="mb-3 size-6 text-[var(--ocean-cta)]" />
          <h3 className="text-lg font-semibold text-white">Licenciatura en Sistemas de la Información</h3>
          <p className="mt-2 text-[#CFDFEA]">Universidad Nacional del Nordeste (UNNE)</p>
          <p className="text-[#CFDFEA]">Facultad de Ciencias Exactas y Naturales y Agrimensura (FaCENA)</p>
          <p className="mt-2 text-sm font-medium text-white">2023 – Actualidad · Estudiante avanzada</p>
          <ul className="landing-list mt-4">
            <li>Sistemas de información y procesos organizacionales</li>
            <li>Bases de datos y SQL</li>
            <li>Análisis y gestión de información</li>
            <li>Digitalización y automatización de procesos</li>
          </ul>
        </article>
        <article className="card-glass p-5 md:p-6">
          <BookOpen aria-hidden="true" className="mb-3 size-6 text-[var(--ocean-cta)]" />
          <h3 className="text-lg font-semibold text-white">IA y Datos 2025</h3>
          <p className="mt-2 text-[#CFDFEA]">IPECD TECH</p>
        </article>
      </div>
    </section>
  );
}
