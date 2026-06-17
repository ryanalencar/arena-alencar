import { contact } from "../content/site";
import { CTAButton } from "./CTAButton";
import { SectionHeading } from "./SectionHeading";

export function LocationContact() {
  return (
    <section id="localizacao" className="bg-arena-charcoal px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Localizacao"
            title="Arena Alencar em Sucatinga, Beberibe - CE"
            description="Consulte horarios pelo WhatsApp e acompanhe novidades, jogos e registros da arena pelo Instagram."
          />
          <address className="mt-8 not-italic text-lg font-bold text-white">{contact.address}</address>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton href={contact.whatsappUrl}>Chamar no WhatsApp</CTAButton>
            <CTAButton href={contact.instagramUrl} variant="secondary">
              Abrir Instagram
            </CTAButton>
          </div>
        </div>
        <a
          href={contact.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-80 items-center justify-center rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(255,31,143,0.28),rgba(255,255,255,0.06))] p-8 text-center transition hover:border-arena-pink/70"
        >
          <span className="max-w-sm text-xl font-black text-white">
            Ver localizacao de Sucatinga, Beberibe - CE no mapa
          </span>
        </a>
      </div>
    </section>
  );
}
