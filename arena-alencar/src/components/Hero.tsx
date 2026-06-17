import { contact, rentalOptions } from "../content/site";
import { CTAButton } from "./CTAButton";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-arena-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,31,143,0.25),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.06),transparent_35%)]" />
      <div aria-hidden="true" className="motion-line absolute right-8 top-24 hidden text-8xl font-black text-arena-pink/20 sm:block">
        ///
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <div className="flex flex-col justify-center">
          <p className="animate-rise inline-flex w-fit rounded-full border border-arena-pink/50 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-arena-pink">
            Sucatinga, Beberibe - CE
          </p>
          <h1 className="animate-rise-delay-1 mt-6 max-w-4xl text-5xl font-black leading-none text-white sm:text-6xl lg:text-7xl">
            Alugue quadras de areia para jogar hoje
          </h1>
          <p className="animate-rise-delay-2 mt-6 max-w-2xl text-lg leading-8 text-white/72">
            Beach Tennis, Volei de Praia e Futevolei com estrutura pronta para jogos por hora, pacotes e day use na Arena
            Alencar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton href={contact.whatsappUrl}>Consultar horarios no WhatsApp</CTAButton>
            <CTAButton href={contact.instagramUrl} variant="secondary">
              Ver Instagram
            </CTAButton>
          </div>
        </div>
        <div id="aluguel" className="grid content-center gap-4">
          {rentalOptions.map((option, index) => (
            <article
              key={option.title}
              className={`rounded-lg border border-white/10 bg-white/[0.06] p-6 shadow-2xl transition duration-300 hover:-translate-y-1 hover:border-arena-pink/60 hover:shadow-glow ${
                index === 0 ? "bg-arena-pink text-white" : ""
              }`}
            >
              <p className={`text-xs font-black uppercase tracking-[0.2em] ${index === 0 ? "text-white/75" : "text-arena-pink"}`}>
                {option.highlight}
              </p>
              <h2 className="mt-3 text-2xl font-black">{option.title}</h2>
              <p className={`mt-2 leading-7 ${index === 0 ? "text-white/85" : "text-white/68"}`}>{option.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
