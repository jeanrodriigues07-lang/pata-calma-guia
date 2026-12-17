import { forwardRef } from "react";
import Stars from "@/components/shared/Stars";
import BreedSelector from "@/components/shared/BreedSelector";
import BreedHighlight from "@/components/shared/BreedHighlight";
import CheckoutLink from "@/components/shared/CheckoutLink";
import { BONUS_IMAGES } from "@/data/images";
import { BONUS_TOTAL, PRICE, PRICE_ANCHOR, PRODUCT_NAME } from "@/config";
import { useBreed } from "@/context/BreedContext";
import PriceRow from "./PriceRow";
import MiniTestimonials from "./MiniTestimonials";
import InfoAccordions from "./InfoAccordions";

const ProductInfo = forwardRef<HTMLAnchorElement>(function ProductInfo(_props, ctaRef) {
  const { breed, seuCao } = useBreed();
  const bullets = [
    `Corrige hábitos hiperativos e teimosos ${breed ? `do ${seuCao}` : ""}`.trim(),
    "Funciona para as 10 raças mais amadas do Brasil, de qualquer porte e idade",
    breed ? `Criado com orientação veterinária para a mente do ${breed.nome}` : "Criado com orientação veterinária para a mente de cada raça",
    "Passo a passo fácil e direto ao ponto",
    "Acesso imediato ao web app com atualizações mensais GRÁTIS",
  ];

  return (
    <div>
      <div className="flex items-center gap-2 font-body text-[13px] tracking-[0.6px] text-ink2 md:text-[14px]">
        <Stars color="#dca963" size={13} />
        <span>4,8/5 Estrelas • 15.000+ Tutores Felizes</span>
      </div>
      <h1 className="mt-[6px] font-heading text-[26px] font-bold leading-[1.25] tracking-[0.6px] text-ink md:text-[31px]">
        {PRODUCT_NAME}
        {breed && <span className="mt-1 block text-[16px] font-bold text-caramel md:text-[18px]">Edição {breed.nome}</span>}
      </h1>

      <ul className="mt-[14px] space-y-[6px] font-body text-[14px] tracking-[0.6px] text-ink2 md:text-[14.5px]">
        {bullets.map((b) => (
          <li key={b} className="flex gap-[6px]">
            <span aria-hidden="true">✅</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <BreedSelector title="Escolha a raça do seu cão:" variant="sales" className="mt-[18px]" />
      <BreedHighlight variant="sales" className="mt-3" />

      <div className="mt-[18px] flex items-center gap-[10px]">
        <span className="h-[4px] min-w-[14px] flex-1 rounded-full bg-caramel" />
        <span className="whitespace-nowrap text-center font-heading text-[12px] font-black uppercase tracking-[0.2px] text-ink min-[400px]:text-[13px] md:text-[15px]">
          TEMPO LIMITADO: {BONUS_TOTAL}+ EM BÔNUS GRÁTIS
        </span>
        <span className="h-[4px] min-w-[14px] flex-1 rounded-full bg-caramel" />
      </div>
      <div className="mt-[14px] grid grid-cols-2 gap-[12px]">
        {BONUS_IMAGES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`Bônus grátis inclusos — parte ${i + 1}`}
            loading="lazy"
            className="aspect-square w-full rounded-[8px] object-cover"
          />
        ))}
      </div>

      <div className="mt-[22px]">
        <PriceRow />
      </div>

      <CheckoutLink
        ref={ctaRef}
        className="mt-[14px] flex min-h-[46px] w-full flex-col items-center justify-center rounded-[6px] bg-caramel px-4 py-[10px] text-center whitespace-nowrap font-heading text-[15px] font-bold uppercase tracking-[0.5px] text-cream shadow-sm min-[400px]:text-[16px] md:tracking-[1px] transition-opacity hover:opacity-90 md:min-h-[49px] md:text-[18px]"
      >
        <span>
          GARANTIR ACESSO POR {PRICE}{" "}
          <s className="ml-1 text-[12px] font-bold opacity-75 md:text-[13px]">{PRICE_ANCHOR}</s>
        </span>
      </CheckoutLink>
      <p className="mt-2 text-center font-body text-[12px] tracking-[0.4px] text-[#777]">
        🔒 Compra segura · Acesso imediato pelo celular e computador
      </p>

      <MiniTestimonials />
      <InfoAccordions />
    </div>
  );
});

export default ProductInfo;
