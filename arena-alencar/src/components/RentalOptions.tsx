import { contact, rentalOptions } from "../content/site";
import { CTAButton } from "./CTAButton";
import { SectionHeading } from "./SectionHeading";

export function RentalOptions() {
  return (
    <section id="aluguel" className="bg-arena-charcoal px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Aluguel"
          title="Escolha o formato ideal para jogar na areia"
          description="Sem valores fixos publicados por enquanto: consulte horarios, pacotes e disponibilidade diretamente pelo WhatsApp."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {rentalOptions.map((option) => (
            <article
              key={option.title}
              className="rounded-lg border border-white/10 bg-arena-black p-6 transition duration-300 hover:-translate-y-1 hover:border-arena-pink/60"
            >
              <p className="text-xs font-black uppercase tracking-[0.22em] text-arena-pink">{option.highlight}</p>
              <h3 className="mt-4 text-2xl font-black text-white">{option.title}</h3>
              <p className="mt-3 min-h-24 leading-7 text-white/68">{option.description}</p>
              <CTAButton href={contact.whatsappUrl} variant="secondary" className="mt-6 w-full">
                Consultar valores
              </CTAButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
