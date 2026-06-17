import { contact } from "../content/site";
import { CTAButton } from "./CTAButton";

export function FinalCTA() {
  return (
    <section id="contato" className="bg-arena-pink px-4 py-16 text-center text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-white/75">Contato</p>
        <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">Quer jogar na Arena Alencar?</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/86">
          Chame no WhatsApp para consultar valores, horarios, pacotes e day use para sua proxima partida na areia.
        </p>
        <CTAButton href={contact.whatsappUrl} variant="dark" className="mt-8">
          Falar no WhatsApp
        </CTAButton>
      </div>
    </section>
  );
}
