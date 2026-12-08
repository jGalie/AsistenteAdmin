import { Mail, MessageCircle, Phone } from 'lucide-react';

const contactLinks = [
  { icon: Mail, label: 'Correo electrónico', detail: 'juli.gauna09@gmail.com', href: 'mailto:juli.gauna09@gmail.com' },
  { icon: Phone, label: 'Teléfono', detail: '+54 9 3795 031464', href: 'tel:+5493795031464' },
  { icon: MessageCircle, label: 'WhatsApp', detail: 'Enviar mensaje', href: 'https://wa.me/5493795031464' },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="landing-section">
      <h2 id="contact-title" className="landing-heading">Contacto</h2>
      <p className="mb-5 max-w-2xl leading-relaxed text-[#CFDFEA]">
        Podés contactarme por oportunidades en gestión administrativa, procesamiento de información y sistemas de gestión empresarial.
      </p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {contactLinks.map(({ icon: Icon, label, detail, href }) => (
          <li key={label} className="min-w-0">
            <a href={href} className="card-glass card-hover-landing flex h-full items-center gap-3 p-4">
              <Icon aria-hidden="true" className="size-6 shrink-0 text-[var(--ocean-cta)]" />
              <span className="min-w-0">
                <span className="block font-semibold text-white">{label}</span>
                <span className="block break-words text-sm text-[#CFDFEA]">{detail}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
