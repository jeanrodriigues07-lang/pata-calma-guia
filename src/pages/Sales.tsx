import { useEffect, useRef, useState } from "react";
import Ticker from "@/components/sales/Ticker";
import Header from "@/components/sales/Header";
import ProductGallery from "@/components/sales/ProductGallery";
import ProductInfo from "@/components/sales/ProductInfo";
import ImageTextBlocks from "@/components/sales/ImageTextBlocks";
import ReviewCards from "@/components/sales/ReviewCards";
import Results from "@/components/sales/Results";
import Comparison from "@/components/sales/Comparison";
import Faq from "@/components/sales/Faq";
import Footer from "@/components/sales/Footer";
import StickyBar from "@/components/sales/StickyBar";
import { BRAND, PRODUCT_NAME } from "@/config";

export default function Sales() {
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [stickyHeight, setStickyHeight] = useState(0);

  useEffect(() => {
    document.title = `${PRODUCT_NAME} | ${BRAND}`;
  }, []);

  // A barra fixa só aparece depois que o botão principal sai por cima da tela (rolando para baixo)
  useEffect(() => {
    const update = () => {
      const cta = ctaRef.current;
      if (!cta) return;
      setShowSticky(window.scrollY > 0 && cta.getBoundingClientRect().bottom < 0);
      setStickyHeight(stickyRef.current?.offsetHeight ?? 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-body text-ink">
      <Ticker
        className="bg-[#121212] text-white"
        items={["Oferta Por Tempo Limitado!", "Aprovado por 15.000+ Tutores", "Acesso Imediato ao Web App", "10 Raças, 10 Cérebros Diferentes"]}
      />
      <Header />
      <main>
        <section className="mx-auto grid max-w-[1400px] grid-cols-1 gap-[22px] px-0 pt-0 md:grid-cols-[55%_1fr] md:gap-[45px] md:px-[50px] md:pt-[36px]">
          <div className="px-[6px] pt-[10px] md:px-0 md:pt-0">
            <ProductGallery />
          </div>
          <div className="px-4 md:px-0">
            <ProductInfo ref={ctaRef} />
          </div>
        </section>
        <Ticker
          className="mt-[36px] bg-caramel text-white"
          speed="50s"
          items={["Orientação Aprovada Por Veterinários", "Junte-se a Milhares de Tutores Felizes", "Feito Para o Cérebro de Cada Raça"]}
        />
        <div className="mt-[24px]">
          <ImageTextBlocks />
        </div>
        <ReviewCards />
        <Results />
        <Comparison />
        <Faq />
      </main>
      {/* Reserva o espaço da barra fixa apenas enquanto ela está visível */}
      <div className="bg-caramel" style={{ paddingBottom: showSticky ? stickyHeight : 0 }}>
        <Footer />
      </div>
      <StickyBar ref={stickyRef} visible={showSticky} />
    </div>
  );
}
