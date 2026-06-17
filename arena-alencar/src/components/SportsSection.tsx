import { sports } from "../content/site";
import { SectionHeading } from "./SectionHeading";

export function SportsSection() {
  return (
    <section id="esportes" className="bg-arena-black px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Esportes"
          title="Beach Tennis, Volei de Praia e Futevolei em Beberibe"
          description="Conteudo pensado para quem procura uma arena de areia em Sucatinga para jogar, treinar ou reunir amigos."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {sports.map((sport) => (
            <article key={sport.title} className="rounded-lg border border-white/10 bg-white/[0.05] p-6">
              <h3 className="text-2xl font-black text-white">{sport.title}</h3>
              <p className="mt-4 leading-7 text-white/68">{sport.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
