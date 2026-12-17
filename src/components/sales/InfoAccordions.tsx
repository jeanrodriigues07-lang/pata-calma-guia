import { Package, Undo2 } from "lucide-react";
import Accordion from "./Accordion";
import { BONUSES } from "@/data/bonuses";
import { BRAND, PRODUCT_NAME } from "@/config";
import { useBreed } from "@/context/BreedContext";

const titleCls = "font-heading text-[16px] font-bold tracking-[0.8px] text-ink md:text-[17px]";
const bodyCls = "space-y-[12px] font-body text-[14px] leading-[1.6] tracking-[0.5px] text-ink2";

export default function InfoAccordions() {
  const { seuCao, breed } = useBreed();
  const today = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

  return (
    <div className="mt-[22px] border-t border-[#e6e6e6]">
      <Accordion icon={<Package size={20} strokeWidth={1.4} />} title="O que está incluído?" titleClassName={titleCls}>
        <div className={bodyCls}>
          <p>
            <strong>Todo o conteúdo é liberado na hora no web app, para você começar a treinar hoje mesmo, pelo celular ou computador!</strong>
          </p>
          <p>
            <strong>E MAIS: enviamos atualizações mensais GRÁTIS, para você sempre ter material de treino novo e atualizado sem pagar nada!</strong>
          </p>
          <p>
            <strong>Última atualização -</strong> {today}
          </p>
          <p>
            <strong>1x {PRODUCT_NAME} (Web App):</strong> O sistema passo a passo para transformar {seuCao} hiperativo,
            teimoso ou com “surdez seletiva” em um companheiro calmo e focado
            {breed ? `, respeitando o jeito da raça (${breed.traco})` : ", respeitando o cérebro de cada raça"} (sem brigar com a genética dele).
          </p>
          {BONUSES.map((b) => (
            <p key={b.name}>
              <strong>
                1x {b.name} — Valor {b.value}:
              </strong>{" "}
              {b.description} <strong className="text-caramel">- BÔNUS GRÁTIS</strong>
            </p>
          ))}
        </div>
      </Accordion>
      <Accordion icon={<Undo2 size={20} strokeWidth={1.4} />} title={`Garantia ${BRAND} de 90 Dias`} titleClassName={titleCls}>
        <div className={bodyCls}>
          <p>Nosso compromisso é garantir que cada compra feita com a gente seja a melhor decisão para você e sua família.</p>
          <p>
            Depois de seguir as ações simples do web app, se você não perceber melhora em até 90 dias de aplicação, nossa
            garantia te protege. É só falar com a nossa equipe e devolvemos 100% do seu dinheiro.
          </p>
        </div>
      </Accordion>
    </div>
  );
}
