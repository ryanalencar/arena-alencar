import { infrastructureItems } from "../content/site";
import { SectionHeading } from "./SectionHeading";

export function Infrastructure() {
  return (
    <section id="estrutura" className="bg-arena-sand px-4 py-16 text-arena-black sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          tone="light"
          eyebrow="Estrutura"
          title="Tudo pronto para voce chegar e jogar"
          description="A Arena Alencar oferece uma base pratica para jogos de areia durante o dia ou a noite."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {infrastructureItems.map((item, index) => (
            <article key={item} className="rounded-lg bg-white p-5 shadow-sm">
              <p className="text-3xl font-black text-arena-pink">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-5 text-lg font-black">{item}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
