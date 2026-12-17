import type { ReactNode } from "react";
import { BENEFIT_GIFS } from "@/data/images";
import { useBreed } from "@/context/BreedContext";

type Block = { img: string; alt: string; title: ReactNode; body: ReactNode };

export default function ImageTextBlocks() {
  const { seuCao, SeuCao, breed } = useBreed();
  const blocks: Block[] = [
    {
      img: BENEFIT_GIFS[0],
      alt: "Cão destruindo roupas sozinho em casa",
      title: "Saia de Casa Sem Culpa (e Acabe Com o Choro Constante)",
      body: (
        <>
          <p>
            {SeuCao} <strong>entra em pânico</strong> no segundo em que você pega as chaves ou sai pela porta?
          </p>
          <p>
            A ansiedade de separação é <strong>muito comum</strong>
            {breed ? ` em ${breed.plural}` : " em cães de companhia"}, <strong>mas tem solução.</strong>
          </p>
          <p>
            Ensinamos a <strong>Rotina da Independência</strong>, que transforma com segurança um cão estressado e chorão em
            um <strong>companheiro calmo e confiante</strong> que tira uma soneca enquanto você está fora, salvando{" "}
            <strong>seus móveis, seus tapetes e a sua paz.</strong>
          </p>
        </>
      ),
    },
    {
      img: BENEFIT_GIFS[1],
      alt: "Filhote mordiscando a mão do tutor",
      title: "Hora de Acabar Com as Mordidas e os Pulos de Vez",
      body: (
        <>
          <p>
            Seu filhote fofo de repente virou um <strong>adolescente fora de controle</strong>?
          </p>
          <p>
            Os pulos e as mordidinhas na brincadeira deixam de ser fofos e passam a <strong>machucar de verdade</strong> e
            a assustar <strong>visitas e desconhecidos.</strong>
          </p>
          <p>
            Ensinamos a instalar um <strong>“Botão de Desligar”</strong> no cérebro do {seuCao}, para você finalmente
            receber amigos <strong>sem precisar trancar o cachorro em outro cômodo.</strong>
          </p>
        </>
      ),
    },
    {
      img: BENEFIT_GIFS[2],
      alt: "Cão tentando pegar comida da bancada da cozinha",
      title: "Evite Uma Ida de R$ 1.500+ à Emergência Veterinária",
      body: (
        <>
          <p>
            Muitos cães viram especialistas em <strong>roubar comida da bancada da cozinha ou da mesa de jantar.</strong>
          </p>
          <p>
            Isso não é só irritante, <strong>é muito perigoso!</strong>
          </p>
          <p>
            Comer alimentos tóxicos <em>(como chocolate, cebola, uva ou ossos cozidos)</em> leva a uma{" "}
            <strong>
              ida assustadora de R$ 1.500+ ao veterinário de emergência.. <em>ou coisa pior!</em>
            </strong>
          </p>
        </>
      ),
    },
    {
      img: BENEFIT_GIFS[3],
      alt: "Cão recém-tosado olhando pela janela do carro",
      title: "Mantenha a Pelagem Saudável e Acabe Com Aquele Olhar de Culpa",
      body: (
        <>
          <p>
            No banho e tosa, você é <strong>julgado, paga taxa extra e recebe de volta um cão triste</strong> e raspado.
            Depois vem a culpa. Ele treme, fica sem graça e te olha como quem diz{" "}
            <strong>
              <em>“O que eu fiz de errado?”</em>
            </strong>
          </p>
          <p>
            Nosso <strong>Segredo da Escovação Sem Nós</strong> acaba com os embolos antes de começarem. Você vai{" "}
            <strong>manter a pelagem macia, economizar centenas de reais em desembolo</strong> e nunca mais ver{" "}
            <strong>aquele olhar de partir o coração.</strong>
          </p>
        </>
      ),
    },
  ];

  return (
    <section className="mx-auto max-w-[1400px] md:px-[50px]">
      {blocks.map((b, i) => {
        const imgRight = i % 2 === 1;
        return (
          <div key={i} className="grid grid-cols-1 items-center md:grid-cols-2 md:py-[4px]">
            <div className={`px-4 pt-[24px] md:px-0 md:pt-0 ${imgRight ? "md:order-2" : ""}`}>
              <img src={b.img} alt={b.alt} loading="lazy" className="aspect-square w-full rounded-[12px] object-cover" />
            </div>
            <div className={`px-4 pt-[22px] md:self-start md:px-[70px] md:pt-[60px] ${imgRight ? "md:order-1 md:pl-0" : "md:pr-0"}`}>
              <h2 className="font-heading text-[24px] font-bold leading-[1.3] tracking-[0.6px] text-ink md:text-[32px]">{b.title}</h2>
              <div className="mt-[20px] space-y-[12px] font-body text-[14px] leading-[1.95] tracking-[0.6px] text-ink2 md:text-[15px] [&_strong]:text-ink">
                {b.body}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
