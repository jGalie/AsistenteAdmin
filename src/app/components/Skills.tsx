import {
  Smile,
  MessageCircle,
  Clock,
  CalendarCheck,
  FileSpreadsheet,
  FileText,
  MessageSquare,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function Skills() {
  const softSkills = [
    { name: 'Buena presencia', icon: Smile },
    { name: 'Simpatía', icon: MessageCircle },
    { name: 'Comunicación clara', icon: MessageCircle },
    { name: 'Predisposición horaria', icon: Clock },
    { name: 'Organización', icon: CalendarCheck },
  ];

  const technicalSkills = [
    { name: 'Excel intermedio', icon: FileSpreadsheet },
    { name: 'Word', icon: FileText },
    { name: 'WhatsApp Business', icon: MessageSquare },
    { name: 'Gestión de agendas', icon: Calendar },
    { name: 'Conocimiento en técnicas de uñas y productos del rubro', icon: Sparkles },
  ];

  return (
    <section id="skills" className="py-20 px-4 md:px-8 bg-[var(--nude-100)]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-[var(--rose-powder-soft)] rounded-[12px] mb-4 animate-radius">
              <p className="text-sm font-['Inter'] text-[var(--primary)]">Capacidades</p>
            </div>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[var(--foreground)] mb-4">
              Habilidades
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12">
          <ScrollReveal delay={100}>
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-8 bg-[var(--primary)] rounded-full" />
                <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl text-[var(--foreground)]">
                  Blandas
                </h3>
              </div>
              <div className="space-y-4">
                {softSkills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <ScrollReveal key={index} delay={150 + index * 60}>
                      <div
                        className="bg-white rounded-[12px] p-5 shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-4 border border-[var(--border)] animate-radius"
                      >
                        <div className="flex-shrink-0 w-12 h-12 bg-[var(--rose-100)] rounded-[12px] flex items-center justify-center animate-radius">
                          <Icon className="w-6 h-6 text-[var(--primary)]" />
                        </div>
                        <span className="font-['Inter'] text-base text-[var(--foreground)]">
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
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-8 bg-[var(--primary)] rounded-full" />
                <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl text-[var(--foreground)]">
                  Técnicas
                </h3>
              </div>
              <div className="space-y-4">
                {technicalSkills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <ScrollReveal key={index} delay={200 + index * 60}>
                      <div
                        className="bg-white rounded-[12px] p-5 shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-4 border border-[var(--border)] animate-radius"
                      >
                        <div className="flex-shrink-0 w-12 h-12 bg-[var(--gold-100)] rounded-[12px] flex items-center justify-center animate-radius">
                          <Icon className="w-6 h-6 text-[var(--primary)]" />
                        </div>
                        <span className="font-['Inter'] text-base text-[var(--foreground)]">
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
