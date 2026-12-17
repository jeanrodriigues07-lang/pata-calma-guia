import { Check, X } from "lucide-react";
import { BRAND } from "@/config";
import { useBreed } from "@/context/BreedContext";

export default function Comparison() {
  const { breed } = useBreed();
  const rows = [
    "Feito Para a Mente de Cada Raça",
    "Protocolos de Tosa e Pelagem",
    "Resolve Pulos, Mordidas e Ansiedade",
    "Funciona Em Qualquer Porte, Idade ou Sexo",
  ];
  return (
    <section className="mx-auto mt-[50px] grid max-w-[1400px] grid-cols-1 items-center gap-[30px] px-4 md:mt-[64px] md:grid-cols-2 md:gap-[60px] md:px-[50px]">
      <div className="text-center">
        <h2 className="font-heading text-[24px] font-bold leading-[1.3] tracking-[0.6px] text-ink md:text-[32px]">
          Pare de Usar Dicas “Genéricas” de Adestramento
        </h2>
        <div className="mt-[18px] space-y-[12px] font-body text-[14px] leading-[1.95] tracking-[0.6px] text-ink2 md:text-[15px]">
          <p>
            O adestramento genérico trata todo cão como se fosse igual,{" "}
            <strong className="text-ink">
              <em>mas cada raça tem um cérebro diferente.</em>
            </strong>
          </p>
          <p>
            Este guia foi <strong className="text-ink">feito para a mente {breed ? `do ${breed.nome}` : "de cada raça"}</strong>, para
            você finalmente parar de <strong className="text-ink">brigar com a natureza {breed ? `do seu ${breed.nomeTexto}` : "do seu cão"}</strong> e
            começar a ser ouvido.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[500px]">
        <div className="grid grid-cols-[1fr_84px_64px] pb-[6px] text-center font-heading text-[14px] font-bold tracking-[0.5px] text-ink2 md:grid-cols-[1fr_100px_80px] md:text-[16px]">
          <span />
          <span className="whitespace-nowrap text-caramel">{BRAND}</span>
          <span>Outros</span>
        </div>
        <div className="overflow-hidden rounded-[2rem] shadow-[0_4px_14px_rgba(0,0,0,0.15)]">
          {rows.map((r, i) => (
            <div
              key={r}
              className={`grid grid-cols-[1fr_84px_64px] items-stretch md:grid-cols-[1fr_100px_80px] ${
                i < rows.length - 1 ? "border-b border-[#ececec]" : ""
              }`}
            >
              <div className="flex items-center justify-center border-b border-white/10 bg-caramel px-3 py-[13px] text-center font-heading text-[13px] font-bold leading-[1.25] tracking-[0.5px] text-white md:text-[15px]">
                {r}
              </div>
              <div className="flex items-center justify-center bg-white">
                <Check size={26} strokeWidth={3} className="text-check" aria-label="Sim" />
              </div>
              <div className="flex items-center justify-center bg-white">
                <X size={20} strokeWidth={3} className="text-ink" aria-label="Não" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
