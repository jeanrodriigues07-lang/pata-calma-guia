import { ShoppingCart } from "lucide-react";
import CheckoutLink from "@/components/shared/CheckoutLink";

export default function Header() {
  return (
    <header className="border-b border-[#ececec] bg-white">
      <div className="relative mx-auto flex h-[64px] max-w-[1400px] items-center justify-center px-4 md:h-[84px] md:px-[50px]">
        <a href="/oferta" className="font-heading text-[26px] font-extrabold lowercase leading-none tracking-[-0.5px] text-ink md:text-[30px]" aria-label="Pata Calma — início">
          pata<span className="mx-[1px] inline-block translate-y-[-1px] text-[0.8em]" aria-hidden="true">🐾</span>calma
        </a>
        <CheckoutLink
          aria-label="Carrinho"
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-ink md:right-[60px]"
        >
          <ShoppingCart size={24} strokeWidth={1.4} />
        </CheckoutLink>
      </div>
    </header>
  );
}
