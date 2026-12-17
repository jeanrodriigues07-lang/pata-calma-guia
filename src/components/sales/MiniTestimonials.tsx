import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MINI_TESTIMONIAL_PHOTOS } from "@/data/images";
import { useBreed } from "@/context/BreedContext";

export default function MiniTestimonials() {
  const { seuCao } = useBreed();
  const items = [
    {
      author: "Márcia L., 67",
      text: "Ele pulava e mordiscava quando ficava empolgado. Agora temos regras e jogos que ensinam um comportamento calmo, ainda brincalhão, mas sem caos.",
    },
    {
      author: "Sueli M., 58",
      text: "Amamos nosso cachorro, mas ele se jogava em cada visita como um míssil. A rotina de boas-vindas do guia mudou tudo em menos de 2 semanas!",
    },
    {
      author: "Regina H., 63",
      text: "A gente tinha dificuldade para ensinar o lugar do xixi, ela não ouvia e vivia agitada. Seguindo o guia, agora ela avisa quando quer ir. Mudou tudo para nós!",
    },
  ];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % items.length), 6000);
    return () => window.clearInterval(t);
  }, [paused, items.length]);

  const cur = items[i];
  return (
    <div
      className="mt-[26px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carrossel"
      aria-label={`Depoimentos de tutores sobre ${seuCao}`}
    >
      <div className="flex min-h-[96px] items-center gap-[15px]">
        <img
          src={MINI_TESTIMONIAL_PHOTOS[i]}
          alt={`Cão de ${cur.author}`}
          loading="lazy"
          className="h-[50px] w-[50px] shrink-0 rounded-full object-cover"
        />
        <div className="flex-1">
          <p className="font-body text-[14px] leading-[1.35] tracking-[0.6px] text-ink2">{cur.text}</p>
          <p className="mt-[6px] border-t border-[#ececec] pt-[6px] font-body text-[13px] italic tracking-[0.6px] text-[#8a8a8a]">
            {cur.author}
          </p>
        </div>
      </div>
      <div className="mt-[14px] flex items-center justify-center gap-[6px]">
        <button type="button" aria-label="Depoimento anterior" onClick={() => setI((i - 1 + items.length) % items.length)} className="p-1 text-ink">
          <ChevronLeft size={14} />
        </button>
        {items.map((_, k) => (
          <button
            key={k}
            type="button"
            aria-label={`Ir para o depoimento ${k + 1}`}
            onClick={() => setI(k)}
            className={`h-[8px] w-[8px] rounded-full border border-ink ${k === i ? "bg-ink" : "bg-transparent"}`}
          />
        ))}
        <button type="button" aria-label="Próximo depoimento" onClick={() => setI((i + 1) % items.length)} className="p-1 text-ink">
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
