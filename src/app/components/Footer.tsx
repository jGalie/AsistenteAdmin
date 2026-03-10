import { ScrollReveal } from './ScrollReveal';

export function Footer() {
  return (
    <footer className="bg-[var(--emerald-deep)] border-t border-white/10 text-white py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col items-center justify-center text-center space-y-4">
            <h3 className="font-['Poppins'] text-2xl font-semibold">Julieta I. Gauna</h3>
            <p className="font-['Inter'] text-[#D1E7E3] max-w-md">
              Postulación Área E-Commerce — gestión de plataformas digitales, análisis de datos y optimización de procesos online.
            </p>
            <div className="pt-6 border-t border-white/10 w-full max-w-md">
              <p className="font-['Inter'] text-sm text-[#D1E7E3]/80">
                © 2026
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
