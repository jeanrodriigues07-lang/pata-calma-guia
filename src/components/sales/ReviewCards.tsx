import { useRef, useState } from "react";
import { TESTIMONIAL_PHOTOS } from "@/data/images";
import { useBreed } from "@/context/BreedContext";
import Stars from "@/components/shared/Stars";

export default function ReviewCards() {
  const { breed } = useBreed();
  const row = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const reviews = [
    {
      title: "Salvou Minha Rotina",
      text: `${breed ? `Meu ${breed.nomeTexto}` : "Meu cachorro"} latia, andava de um lado para o outro e destruía tudo quando a gente saía (mesmo por 20 minutos). O plano do web app salvou nossa rotina. Já estamos em 2–3 horas sem drama nenhum!`,
      author: "Margarete S.",
      photo: TESTIMONIAL_PHOTOS[0],
    },
    {
      title: "Voltamos a Amar os Passeios",
      text: "Eu odiava passear porque ele puxava e latia para os outros cães. O guia explicou o que realmente disparava isso e nos deu um plano simples para relaxar. Agora nós dois amamos os passeios!",
      author: "Juliana T.",
      photo: TESTIMONIAL_PHOTOS[1],
    },
    {
      title: "Estou Impressionada",
      text: "Essa raça é incrível, mas é intensa se você não sabe o que fazer. O guia me ajudou com latidos, pulos e o treino de ficar sozinho, tudo em um lugar só. É muito bom ter uma estrutura!",
      author: "Cristiane G.",
      photo: TESTIMONIAL_PHOTOS[2],
    },
  ];

  return (
    <section className="mx-auto mt-[36px] max-w-[1400px] px-4 md:mt-[40px] md:px-[50px]">
      <h2 className="text-center font-heading text-[24px] font-bold tracking-[0.6px] text-ink2 md:text-[32px]">
        O Que Outros Tutores Estão Dizendo..
      </h2>
      <div
        ref={row}
        onScroll={(e) => {
          const el = e.currentTarget;
          setIdx(Math.round(el.scrollLeft / (el.scrollWidth / reviews.length)));
        }}
        className="no-scrollbar -mx-4 mt-[24px] flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 md:mx-0 md:mt-[32px] md:grid md:grid-cols-3 md:gap-[40px] md:overflow-visible md:px-[15px]"
      >
        {reviews.map((r) => (
          <article key={r.author} className="w-[88%] shrink-0 snap-center text-center md:w-auto">
            <div className="relative">
              <img src={r.photo} alt={`Foto de ${r.author} com seu cão`} loading="lazy" className="aspect-square w-full rounded-[12px] object-cover" />
              <span
                aria-hidden="true"
                className="absolute -bottom-[22px] right-[6px] flex h-[50px] w-[50px] items-center justify-center rounded-full bg-caramel font-serif text-[40px] font-bold leading-none text-white"
              >
                <span className="translate-y-[9px]">❞</span>
              </span>
            </div>
            <Stars color="#ffd700" size={19} className="mt-[30px]" />
            <h3 className="mt-[8px] font-heading text-[18px] font-bold tracking-[0.6px] text-ink2">{r.title}</h3>
            <p className="mt-[10px] border-b border-[#ececec] pb-[8px] font-body text-[14px] leading-[1.9] tracking-[0.6px] text-ink2 md:text-[15px]">
              {r.text}
            </p>
            <p className="mt-[10px] font-body text-[13px] font-bold italic tracking-[0.8px] text-ink2">{r.author}</p>
          </article>
        ))}
      </div>
      <p className="mt-3 text-center font-body text-[13px] text-[#777] md:hidden" aria-live="polite">
        {Math.min(idx, reviews.length - 1) + 1} / {reviews.length}
      </p>
    </section>
  );
}
