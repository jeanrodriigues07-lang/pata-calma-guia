import { useEffect } from "react";
import TopBar from "@/components/advertorial/TopBar";
import Headline from "@/components/advertorial/Headline";
import Intro from "@/components/advertorial/Intro";
import Blocks from "@/components/advertorial/Blocks";
import Testimonials from "@/components/advertorial/Testimonials";
import ClosingCta from "@/components/advertorial/ClosingCta";
import BreedSelector from "@/components/shared/BreedSelector";
import BreedHighlight from "@/components/shared/BreedHighlight";
import { BRAND, PRODUCT_NAME } from "@/config";

export default function Advertorial() {
  useEffect(() => {
    document.title = `Por que milhares de tutores confiam neste guia | ${BRAND}`;
  }, []);

  return (
    <div className="min-h-screen bg-white font-body text-ink">
      <TopBar />
      <main className="mx-auto max-w-[1170px] px-[15px]">
        <Headline />
        <Intro />
        <BreedSelector title="Qual é a raça do seu cão?" variant="advertorial" className="mt-[28px] md:mt-[30px]" />
        <BreedHighlight variant="advertorial" className="mt-4" />
        <Blocks />
        <Testimonials />
        <ClosingCta />
      </main>
      <footer className="mt-[40px] pb-[24px] text-center font-body text-[12px] text-[#777]">
        © 2026 {BRAND} · {PRODUCT_NAME}
      </footer>
    </div>
  );
}
