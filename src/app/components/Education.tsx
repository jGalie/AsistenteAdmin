import { GraduationCap, Award } from 'lucide-react';

export function Education() {
  return (
    <section id="education" className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[var(--rose-100)] rounded-full mb-4">
            <p className="text-sm font-['Poppins'] text-[var(--primary)]">Educación</p>
          </div>
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[var(--foreground)] mb-4">
            Formación
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-[var(--rose-50)] to-white rounded-2xl p-8 border-2 border-[var(--primary)] shadow-lg">
            <div className="w-16 h-16 bg-[var(--primary)] rounded-xl flex items-center justify-center mb-6">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-['Playfair_Display'] text-2xl text-[var(--foreground)] mb-3">
              Estudios en Sistemas
            </h3>
            <p className="font-['Poppins'] text-[var(--muted-foreground)]">
              Formación en tecnología que me brinda una ventaja adicional en el manejo de herramientas digitales y adaptación a nuevos sistemas.
            </p>
          </div>

          <div className="bg-gradient-to-br from-[var(--gold-50)] to-white rounded-2xl p-8 border-2 border-[var(--gold-300)] shadow-lg">
            <div className="w-16 h-16 bg-[var(--gold-300)] rounded-xl flex items-center justify-center mb-6">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-['Playfair_Display'] text-2xl text-[var(--foreground)] mb-3">
              Perfil Administrativo
            </h3>
            <p className="font-['Poppins'] text-[var(--muted-foreground)]">
              Enfoque principal en tareas administrativas, gestión y atención al cliente, complementado con conocimientos técnicos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
