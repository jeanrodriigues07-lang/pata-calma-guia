import { forwardRef } from "react";
import { GALLERY_IMAGES } from "@/data/images";
import CheckoutLink from "@/components/shared/CheckoutLink";
import { useBreed } from "@/context/BreedContext";
import PriceRow from "./PriceRow";

const StickyBar = forwardRef<HTMLDivElement, { visible: boolean }>(function StickyBar({ visible }, ref) {
  const { breed } = useBreed();
  return (
    <div
      ref={ref}
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-[#e6e6e6] bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)] transition-[transform,visibility] duration-300 ${
        visible ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-[1300px] items-center gap-3 px-3 py-[8px] md:px-6 md:py-[10px]">
        <img
          src={GALLERY_IMAGES[0].replace("width=1200", "width=150")}
          alt=""
          className="hidden h-[52px] w-[52px] shrink-0 rounded-[8px] object-cover sm:block"
        />
        <div className="min-w-0 flex-1">
          <p className="hidden truncate sm:block font-heading text-[13px] font-bold text-ink md:text-[15px]">
            Guia de Adestramento por Raça{breed ? ` · ${breed.nome}` : ""}
          </p>
          <PriceRow compact />
        </div>
        <CheckoutLink
          tabIndex={visible ? 0 : -1}
          className="shrink-0 rounded-[6px] bg-caramel whitespace-nowrap px-3 py-[12px] font-heading text-[12px] font-bold uppercase tracking-[0.5px] min-[390px]:px-4 min-[390px]:text-[13px] md:tracking-[0.8px] text-cream hover:opacity-90 md:px-8 md:text-[15px]"
        >
          GARANTIR ACESSO
        </CheckoutLink>
      </div>
    </div>
  );
});

export default StickyBar;
