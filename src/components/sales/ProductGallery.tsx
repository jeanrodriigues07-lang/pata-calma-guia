import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_IMAGES } from "@/data/images";

export default function ProductGallery() {
  const [active, setActive] = useState(0);
  const thumbs = useRef<HTMLDivElement>(null);

  const go = (i: number) => {
    const n = (i + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    setActive(n);
    const el = thumbs.current?.children[n] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  return (
    <div className="md:sticky md:top-4">
      <div className="overflow-hidden rounded-[12px]">
        <img
          src={GALLERY_IMAGES[active]}
          alt={`Guia Completo de Adestramento por Raça — imagem ${active + 1} de ${GALLERY_IMAGES.length}`}
          width={1200}
          height={1200}
          className="aspect-square w-full object-contain"
        />
      </div>
      <div className="mt-[10px] flex items-center gap-1">
        <button
          type="button"
          onClick={() => go(active - 1)}
          aria-label="Imagem anterior"
          className="flex h-8 w-6 shrink-0 items-center justify-center text-[#999] hover:text-ink"
        >
          <ChevronLeft size={16} />
        </button>
        <div ref={thumbs} className="no-scrollbar flex flex-1 gap-[8px] overflow-x-auto md:gap-[10px]">
          {GALLERY_IMAGES.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Ver imagem ${i + 1}`}
              aria-current={i === active}
              className={`w-[calc((100%-32px)/5)] shrink-0 overflow-hidden rounded-[8px] border-2 transition-colors md:w-[calc((100%-40px)/5)] ${
                i === active ? "border-ink" : "border-transparent"
              }`}
            >
              <img src={src.replace("width=1200", "width=300")} alt="" loading="lazy" className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(active + 1)}
          aria-label="Próxima imagem"
          className="flex h-8 w-6 shrink-0 items-center justify-center text-[#999] hover:text-ink"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
