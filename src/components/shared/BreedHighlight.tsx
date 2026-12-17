import { useBreed } from "@/context/BreedContext";

type Props = { variant: "advertorial" | "sales"; className?: string };

/** Linha curta de destaque específica da raça selecionada. */
export default function BreedHighlight({ variant, className = "" }: Props) {
  const { breed } = useBreed();
  if (!breed) return null;
  const accent = variant === "sales" ? "border-caramel bg-[#f8f1ec]" : "border-brandred bg-[#fdf1f1]";
  return (
    <p className={`border-l-4 px-3 py-2 font-body text-[14px] leading-[1.6] tracking-[0.4px] text-ink ${accent} ${className}`}>
      <span aria-hidden="true">🧠 </span>
      <strong>O cérebro do {breed.nome}:</strong> <em>{breed.traco}.</em> {breed.dor}
    </p>
  );
}
