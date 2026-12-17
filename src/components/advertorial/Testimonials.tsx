import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIAL_PHOTOS } from "@/data/images";
import { useBreed } from "@/context/BreedContext";
import Stars from "@/components/shared/Stars";

export default function Testimonials() {
  const { breed } = useBreed();
  const row = useRef<HTMLDivElement>(null);
  const items = [
    {
      name: "Fernanda & Thor",
      photo: TESTIMONIAL_PHOTOS[0],
      text: "Ele deixava meus braços roxos de tanto pular e morder quando ficava empolgado. O “botão de desligar” que eles ensinam é um milagre. Agora recebemos visitas sem trancar ele no quarto. O Natal deste ano foi muito mais tranquilo!",
    },
    {
      name: "Juliana & Mel",
      photo: TESTIMONIAL_PHOTOS[1],
      text: `Minha ${breed ? breed.nomeTexto : "cachorra"} achava que a mesa de jantar era um bufê. Já tínhamos ido 2 vezes à emergência por chocolate que ela pegou da mesa. O guia me ajudou a acabar com isso e já me fez economizar muito dinheiro. Obrigada!`,
    },
    {
      name: "Patrícia & Bob",
      photo: TESTIMONIAL_PHOTOS[2],
      text: "Eu não conseguia sair de casa sem ele chorar e arranhar a porta. Me sentia presa, mas o plano de independência do guia funcionou em poucos dias. Agora ele só dorme no sofá quando eu saio. Continua sendo meu menino favorito!",
    },
  ];

  const scroll = (dir: number) => {
    const el = row.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.86, behavior: "smooth" });
  };

  return (
    <section className="mt-[44px] md:mt-[56px]">
      <h2 className="text-center font-heading text-[20px] font-bold leading-[1.3] tracking-[1px] text-ink md:text-[34px] md:tracking-[1.6px]">
        Veja O Que Outros Tutores Estão Dizendo..
      </h2>
      <div className="relative mt-[22px] md:mt-[40px]">
        <div
          ref={row}
          className="no-scrollbar -mx-[15px] flex snap-x snap-mandatory gap-[12px] overflow-x-auto px-[15px] md:mx-0 md:grid md:grid-cols-3 md:gap-[30px] md:overflow-visible md:px-0"
        >
          {items.map((t) => (
            <figure
              key={t.name}
              className="w-[86%] shrink-0 snap-center rounded-[4px] border border-line bg-white p-[8px] md:w-auto md:pt-[15px]"
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <img
                  src={t.photo}
                  alt={`Foto de ${t.name}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <blockquote className="absolute inset-x-[6%] bottom-[6%] rounded-[16px] bg-[#f3f3f3]/95 px-[12px] pb-[10px] pt-[9px] shadow-sm">
                  <p className="font-body text-[11px] leading-[1.45] text-ink md:text-[11.5px] lg:text-[12.5px]">{t.text}</p>
                  <figcaption className="mt-[6px] flex items-center gap-3">
                    <strong className="font-heading text-[11.5px] font-bold text-ink md:text-[12.5px]">{t.name}</strong>
                    <Stars size={13} color="#dca963" />
                    <span
                      aria-hidden="true"
                      className="ml-auto -mb-3 font-serif text-[40px] font-bold leading-none text-gold"
                    >
                      ❞
                    </span>
                  </figcaption>
                </blockquote>
              </div>
            </figure>
          ))}
        </div>
        <div className="mt-3 flex justify-center gap-3 md:hidden">
          <button
            type="button"
            aria-label="Depoimento anterior"
            onClick={() => scroll(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/80 text-white"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Próximo depoimento"
            onClick={() => scroll(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/80 text-white"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
