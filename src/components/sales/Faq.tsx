import { CircleHelp } from "lucide-react";
import Accordion from "./Accordion";
import { PRODUCT_NAME } from "@/config";
import { useBreed } from "@/context/BreedContext";

export default function Faq() {
  const { seuCao, SeuCao, breed } = useBreed();
  const faqs = [
    {
      q: "Em quanto tempo vou ver resultados?",
      a: `A maioria dos tutores percebe uma mudança clara na obediência e na ansiedade de ${seuCao} nos primeiros 3 a 5 dias. Os protocolos de pelagem e alimentação podem trazer alívio literalmente da noite para o dia.`,
    },
    {
      q: `${SeuCao} já é mais velho ou muito teimoso. É tarde demais?`,
      a: "De jeito nenhum! Cães são muito inteligentes e aprendem hábitos novos em qualquer idade. Seja com 8 semanas ou 8 anos, o método funciona porque trabalha com a psicologia natural da raça dele.",
    },
    {
      q: "Ajuda com a ansiedade de separação do “cão chiclete”?",
      a: "Sim! Esse é um dos maiores problemas dos tutores. O pacote inclui a nossa rotina passo a passo do “Cão Independente” para acabar com o choro, os uivos e o rodapé roído no segundo em que você sai de casa.",
    },
    {
      q: "É fácil de seguir? Não tenho horas para treinar.",
      a: "Sim. Sabemos que você já está exausto. Por isso o web app não tem aulas longas e chatas: são micro-hábitos diários de 5 minutos e ajustes simples na rotina, que cabem em qualquer agenda corrida, direto do seu celular.",
    },
    {
      q: "Meu cão é de porte mini (ou grande), vai funcionar?",
      a: `Sim! Do Pinscher ao Labrador, o que muda é a raça, não o tamanho. O web app tem um caminho específico para cada uma das 10 raças${breed ? `, incluindo o ${breed.nome},` : ""} e serve para qualquer porte, idade ou sexo.`,
    },
    {
      q: `Por que vocês criaram o ${PRODUCT_NAME}?`,
      a: "Porque cansamos de ver tutores sobrecarregados, passando vergonha com pulos e sendo julgados no banho e tosa. O adestramento genérico ignora completamente que o cérebro de cada raça é diferente. Quisemos dar aos tutores um caminho específico, com orientação veterinária, para cada raça.",
    },
    {
      q: "Cobre a pelagem e como evitar a tosa “máquina zero”?",
      a: "Com certeza. Incluímos um bônus inteiro dedicado a manter a pelagem bonita e sem nós, para você nunca mais passar pela vergonha da tosa “máquina zero”, nem ver aquele olhar de culpa depois.",
    },
    {
      q: "Já tentei outros métodos e não deu certo. O que este tem de diferente?",
      a: "A maioria dos métodos falha porque tenta fazer todo cão agir igual. Cada raça tem instintos e motivações próprias. Este sistema é diferente porque mostra como usar a inteligência específica da raça a seu favor, para que ele QUEIRA te ouvir.",
    },
  ];
  return (
    <section className="mx-auto mt-[50px] max-w-[736px] px-4 md:mt-[50px] md:px-0">
      <h2 className="text-center font-heading text-[24px] font-bold tracking-[0.6px] text-ink md:text-[32px]">
        Suas Dúvidas Respondidas
      </h2>
      <div className="mt-[24px] border-t border-[#e6e6e6]">
        {faqs.map((f) => (
          <Accordion
            key={f.q}
            icon={<CircleHelp size={19} strokeWidth={1.3} />}
            title={f.q}
            titleClassName="font-body text-[14px] font-bold tracking-[0.6px] text-ink md:text-[15px]"
          >
            <p className="pl-[29px] font-body text-[14px] leading-[1.8] tracking-[0.5px] text-ink2">{f.a}</p>
          </Accordion>
        ))}
      </div>
    </section>
  );
}
