import { Briefcase, Mail } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const highlights = ['Microsoft Excel', 'Sistemas ERP', 'Gestión administrativa', 'Procesamiento de datos'];

export function Hero() {
  return (
    <section aria-labelledby="name" className="grid items-center gap-6 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] md:gap-12 md:py-14">
      <div className="min-w-0 text-center md:text-left">
        <h1 id="name" className="font-['Poppins'] text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
          Julieta I. Gauna
        </h1>
        <p className="mt-3 text-xl font-medium leading-tight text-[#CFDFEA] md:text-2xl lg:text-3xl">
          Gestión administrativa y análisis de datos
        </p>
        <p className="mt-4 text-base leading-relaxed text-[#CFDFEA] md:max-w-xl">
          Trabajo con registros administrativos, procesamiento de datos y automatización de planillas. Complemento esa experiencia con formación en Sistemas de la Información y conocimientos de sistemas de gestión empresarial.
        </p>
        <ul className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start" aria-label="Áreas de trabajo">
          {highlights.map((highlight) => <li key={highlight} className="chip-skill text-sm">{highlight}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
          <a href="#experience" className="btn-primary-landing inline-flex items-center gap-2 rounded-xl px-4 py-3 font-semibold">
            <Briefcase aria-hidden="true" className="size-5" />
            Ver experiencia
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-4 py-3 font-medium text-white hover:bg-white/10">
            <Mail aria-hidden="true" className="size-5" />
            Contactar
          </a>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[13rem] overflow-hidden rounded-2xl border border-white/15 shadow-lg sm:max-w-64 md:max-w-[21rem]">
        <ImageWithFallback
          src="/hero-julieta.png"
          alt="Retrato de Julieta I. Gauna"
          width={1086}
          height={1158}
          className="block h-auto w-full"
        />
      </div>
    </section>
  );
}
