import {
  Store,
  ChartBar,
  FileSpreadsheet,
  Code2,
  Palette,
  ChartLine,
  FilePen,
  Image,
  CalendarCheck,
  MessageCircle,
  Target,
  BookOpen,
  Users,
  Lightbulb,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const technicalSkills = [
  { name: 'Gestión y optimización de tiendas online', icon: Store },
  { name: 'Análisis de datos y generación de reportes', icon: ChartBar },
  { name: 'Excel avanzado para control y automatización', icon: FileSpreadsheet },
  { name: 'Maquetación frontend responsive', icon: Code2 },
  { name: 'Diseño UX/UI y prototipado de interfaces', icon: Palette },
  { name: 'Looker Studio para visualización de datos', icon: ChartLine },
  { name: 'Gestión de contenido digital', icon: FilePen },
  {
    name: 'Herramientas de edición: Canva, Photoshop, CapCut y Premiere Pro (nivel básico)',
    icon: Image,
  },
];

const professionalSkills = [
  { name: 'Organización y responsabilidad', icon: CalendarCheck },
  { name: 'Comunicación efectiva', icon: MessageCircle },
  { name: 'Orientación a resultados', icon: Target },
  { name: 'Capacidad de aprendizaje rápido', icon: BookOpen },
  { name: 'Trabajo en equipo', icon: Users },
  { name: 'Resolución de problemas', icon: Lightbulb },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 chip-skill mb-4">
              <p className="text-sm font-['Inter'] font-medium">Capacidades</p>
            </div>
            <h2 className="font-['Poppins'] text-3xl md:text-4xl lg:text-[36px] text-white mb-4 font-semibold">
              Habilidades
            </h2>
            <p className="font-['Inter'] text-lg text-[#D1E7E3] max-w-2xl mx-auto">
              Competencias alineadas al área e-commerce, análisis de datos y experiencia de usuario.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <ScrollReveal delay={100}>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-[var(--emerald-cta)] rounded-full" />
                <h3 className="font-['Poppins'] text-2xl md:text-3xl text-white font-semibold">
                  Habilidades técnicas
                </h3>
              </div>
              <div className="space-y-3">
                {technicalSkills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <ScrollReveal key={index} delay={150 + index * 50}>
                      <div className="card-glass card-hover-landing p-4 flex items-center gap-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-[var(--chip-bg)] rounded-xl flex items-center justify-center">
                          <Icon className="w-5 h-5 text-[var(--emerald-cta)]" />
                        </div>
                        <span className="font-['Inter'] text-[15px] text-white leading-snug">
                          {skill.name}
                        </span>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-[var(--emerald-cta)] rounded-full" />
                <h3 className="font-['Poppins'] text-2xl md:text-3xl text-white font-semibold">
                  Habilidades profesionales
                </h3>
              </div>
              <div className="space-y-3">
                {professionalSkills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <ScrollReveal key={index} delay={200 + index * 50}>
                      <div className="card-glass card-hover-landing p-4 flex items-center gap-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-[var(--chip-bg)] rounded-xl flex items-center justify-center">
                          <Icon className="w-5 h-5 text-[var(--emerald-cta)]" />
                        </div>
                        <span className="font-['Inter'] text-[15px] text-white leading-snug">
                          {skill.name}
                        </span>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
