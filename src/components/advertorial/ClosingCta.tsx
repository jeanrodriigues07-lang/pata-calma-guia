import { Link } from "react-router-dom";
import { PRODUCT_NAME } from "@/config";

export default function ClosingCta() {
  return (
    <section className="mt-[44px] text-center md:mt-[54px]">
      <p className="font-heading text-[14px] font-bold uppercase tracking-[1px] text-ink md:text-[16px]">
        OFERTA ESPECIAL TERMINA EM BREVE!
      </p>
      <h2 className="mt-[18px] font-heading text-[20px] font-bold leading-[1.3] tracking-[1px] text-ink md:mt-[22px] md:text-[24px]">
        Garanta o {PRODUCT_NAME} Hoje Antes Que Seja Tarde!
      </h2>
      <Link
        to="/oferta"
        className="mt-[18px] block w-full bg-brandred px-[20px] py-[12px] font-heading text-[14px] font-bold uppercase tracking-[1px] text-white transition-opacity hover:opacity-90 md:mt-[22px] md:text-[16px]"
      >
        VERIFICAR DISPONIBILIDADE DA OFERTA
      </Link>
    </section>
  );
}
