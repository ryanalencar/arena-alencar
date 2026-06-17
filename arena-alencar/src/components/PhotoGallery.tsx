import { galleryImages } from "../content/site";
import { SectionHeading } from "./SectionHeading";

export function PhotoGallery() {
  return (
    <section id="fotos" className="bg-arena-black px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Fotos reais"
            title="Jogos, grupos e energia da Arena Alencar"
            description="A galeria esta pronta para receber fotos reais de partidas na arena. Enquanto isso, os blocos indicam os espacos das imagens finais."
          />
          <p className="max-w-sm text-sm leading-6 text-white/55">
            Substitua os placeholders por imagens em `src/assets/gallery` para mostrar Beach Tennis, Volei de Praia e
            Futevolei na Arena.
          </p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr]">
          {galleryImages.map((image, index) => (
            <figure
              key={image.alt}
              className={`group min-h-64 overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-white/10 via-arena-graphite to-arena-pink/60 p-5 ${
                index === 0 ? "lg:min-h-96" : ""
              }`}
            >
              {image.src ? (
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full rounded-md object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full min-h-56 items-center justify-center rounded-md border border-dashed border-white/20 bg-black/20 text-center text-sm font-bold uppercase tracking-[0.2em] text-white/70">
                  {image.label}
                </div>
              )}
              <figcaption className="mt-4 text-sm text-white/65">{image.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
