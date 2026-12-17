import { DISCOUNT, PRICE_ANCHOR_FULL, PRICE_FULL } from "@/config";

export default function PriceRow({ compact = false }: { compact?: boolean }) {
  if (compact) {
    // Barra fixa: no mobile, preços numa linha e selo pequeno logo abaixo; a partir de md, tudo em linha
    return (
      <div className="flex flex-col items-start gap-[2px] whitespace-nowrap md:flex-row md:items-center md:gap-3">
        <div className="flex items-center gap-x-[6px]">
          <s className="font-body text-[11px] text-[#8a8a8a] md:text-[12px]">{PRICE_ANCHOR_FULL}</s>
          <span className="font-heading text-[16px] font-bold text-ink">{PRICE_FULL}</span>
        </div>
        <span className="rounded-full bg-brandred px-[6px] py-px font-heading text-[9px] font-bold uppercase tracking-[0.5px] text-white md:px-2 md:py-[2px] md:text-[10px]">
          ECONOMIZE {DISCOUNT}
        </span>
      </div>
    );
  }
  return (
    <div className="flex flex-nowrap items-center gap-x-2 md:gap-x-3">
      <s className="font-body text-[15px] text-[#8a8a8a] md:text-[17px]">{PRICE_ANCHOR_FULL}</s>
      <span className="font-heading text-[24px] font-bold leading-none text-ink md:text-[28px]">
        {PRICE_FULL}
      </span>
      <span className="whitespace-nowrap rounded-full bg-brandred px-[10px] py-[5px] font-heading text-[11px] font-bold uppercase tracking-[0.5px] text-white md:px-3 md:text-[12px]">
        ECONOMIZE {DISCOUNT}
      </span>
    </div>
  );
}
