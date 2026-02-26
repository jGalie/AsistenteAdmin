import { ScrollReveal } from './ScrollReveal';

export function Footer() {
  return (
    <footer className="bg-[var(--foreground)] text-white py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col items-center justify-center text-center space-y-4">
          <h3 className="font-['Playfair_Display'] text-2xl">Julieta Gauna</h3>
          <p className="font-['Inter'] text-gray-300 max-w-md">
            Postulación administrativa — Organización, atención al cliente y conocimiento técnico en servicios de uñas.
          </p>
          <div className="pt-6 border-t border-gray-700 w-full max-w-md">
            <p className="font-['Inter'] text-sm text-gray-400">
              © 2026
            </p>
          </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
