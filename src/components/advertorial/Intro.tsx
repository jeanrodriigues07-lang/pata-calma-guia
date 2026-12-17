import { useBreed } from "@/context/BreedContext";

export default function Intro() {
  const { breed, caes } = useBreed();
  const tutores = breed ? `tutores de ${breed.nome}` : "tutores de cães";
  return (
    <div className="adv-text mt-[22px]">
      <p>
        Existe um motivo para veterinários e adestradores verem o mesmo padrão{" "}
        <strong>
          <em>de partir o coração</em>
        </strong>{" "}
        em <strong>tutores sobrecarregados</strong> de {caes} o tempo todo.
      </p>
      <p>
        Braços roxos de mordidas, ansiedade severa, mau comportamento, rodapés destruídos, banho e tosa caríssimos,
        idas de R$ 1.500+ ao veterinário de emergência,{" "}
        <strong>
          <em>e a lista não para.</em>
        </strong>
      </p>
      <p>
        Tudo isso é muito comum, {breed ? `principalmente na raça ${breed.nome}` : "em qualquer raça"},{" "}
        <strong>
          <em>mas também tem solução.</em>
        </strong>
      </p>
      <p>
        Continue lendo para ver <strong>por que milhares</strong> de {tutores} <em>(e seus veterinários)</em>{" "}
        <strong>confiam neste guia..</strong>
      </p>
    </div>
  );
}
