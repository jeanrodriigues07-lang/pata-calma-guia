import { useBreed } from "@/context/BreedContext";
import { PRICE } from "@/config";

export default function Headline() {
  const { breed } = useBreed();
  const tutores = breed ? `Tutores de ${breed.nome}` : "Tutores de Cães";
  return (
    <h1 className="mt-[18px] font-headline text-[21px] font-normal leading-[1.32] tracking-[0.5px] text-ink md:text-[30px] md:leading-[1.3] md:tracking-[0.9px]">
      Por Que <strong className="font-bold">Milhares</strong> de {tutores}{" "}
      <em>(e Seus Veterinários)</em> Confiam Neste <strong className="font-bold">Guia de {PRICE}..</strong>
    </h1>
  );
}
